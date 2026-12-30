import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { doneOnDay, getTodayFocus, nextIdea } from "../data/todayFocus";
import { entryText } from "../data/entryCopy";
import { useReturningVisit, useVisitState } from "./DashboardVisits";
import PreparationSheetButton from "./PreparationSheetButton";
import { preparationForContext } from "../data/supportPathways";
import {
  Activity,
  ArrowRight,
  ChevronRight,
  Baby,
  CalendarDays,
  CheckCircle2,
  Eye,
  Heart,
  Home,
  MessageCircle,
  Milk,
  Quote,
  RefreshCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  getTodaySupportContext,
  getTodaySupportPlan,
  selectTodaySupportPlan,
  todaySupportContexts,
  supporterCheckIn,
} from "../data/todaySupport";

const moodChoices = [
  { self: false, label: "I’m supporting her" },
  { self: true, label: "I could use support, too" },
];

const contextIcons = {
  activity: Activity,
  baby: Baby,
  calendar: CalendarDays,
  heart: Heart,
  home: Home,
  message: MessageCircle,
  milk: Milk,
  shield: ShieldAlert,
};

export default function TodaySupportCard({
  children, profile, checkOwner = () => true, onEditPersonalization,
  onSelectContext = () => Promise.resolve(), onMarkDone = () => Promise.resolve(),
  onOpenResource = () => {}, darkMode = false, language = "en",
  translateText = (value) => value,
}) {
  const tx = (value) => translateText(value);
  const local = (value) => entryText(language, value);
  const [today, setToday] = useState(() => new Date());
  const [planId, setPlanId] = useVisitState("today.plan", "");
  const [forSelf, setForSelf] = useVisitState("today.forSelf", false);
  const [pendingAction, setPendingAction] = useState("");
  const [failedSave, setFailedSave] = useVisitState("today.retry", null);
  const activeRequest = useRef(null);
  const heading = useRef(null);
  const returning = useReturningVisit();
  const moveFocus = useRef(false);
  const storedPlan = getTodaySupportPlan(profile?.todaySupport?.currentPlanId);
  const { topics, focus: recommended, resumeId } = getTodayFocus(profile, today);
  const plan = getTodaySupportPlan(planId);
  const supportingSelf = plan?.context === "mood" && forSelf;
  const guidance = supportingSelf ? supporterCheckIn : plan;
  const selectedContext = plan ? getTodaySupportContext(plan.context) : null;
  const preparation = !supportingSelf && plan && preparationForContext(plan.context);
  const completedToday = doneOnDay(profile?.todaySupport, plan, today);
  const another = !supportingSelf && nextIdea(topics, plan, profile?.todaySupport, today);
  const day = today.toDateString();
  // A history visit can restore an action that isn't the currently saved one.
  const needsSelection = storedPlan?.id !== plan?.id || profile?.todaySupport?.selectedContext !== plan?.context;
  const saveKind = needsSelection ? "select" : completedToday ? "undo" : "done";
  // Never let a stale completion retry do the opposite after a newer save.
  const retry = failedSave?.planId === plan?.id && failedSave?.day === day &&
    (failedSave.kind === "select" || failedSave.kind === saveKind) ? failedSave.kind : null;

  // A late response from this visit must not check or interrupt a new session.
  useLayoutEffect(() => () => { activeRequest.current = null; }, []);

  useEffect(() => {
    if (returning || !heading.current) return;
    // Setup and Today share a route, so the router cannot reset a scrolled form.
    heading.current.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [returning]);

  useEffect(() => {
    const refresh = () => setToday(new Date());
    const midnight = new Date(today);
    midnight.setHours(24, 0, 0, 0);
    const timer = setTimeout(refresh, Math.max(0, midnight.getTime() - Date.now()));
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [today]);

  useEffect(() => {
    if (!moveFocus.current) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    moveFocus.current = false;
  }, [planId]);

  function changeFocus() {
    moveFocus.current = true;
    activeRequest.current = null;
    setToday(new Date());
    setForSelf(false);
    setPlanId("");
    setFailedSave(null);
  }

  function chooseContext(contextId) {
    if (contextId !== "urgent" && (pendingAction || !checkOwner())) return;
    const nextPlan = selectTodaySupportPlan(contextId, profile);
    setFailedSave(null);
    // Show urgent guidance immediately, even during a pending or failed save.
    moveFocus.current = true;
    setForSelf(false);
    setPlanId(nextPlan.id);
    if (nextPlan.urgent) {
      activeRequest.current = null;
      if (!pendingAction && checkOwner()) onSelectContext(contextId);
      return;
    }
    saveAction(nextPlan, "select");
  }

  async function saveAction(target, kind) {
    if (!target || target.urgent || activeRequest.current || pendingAction || !checkOwner()) return;
    const now = new Date();
    setToday(now);
    if (kind !== "select" && now.toDateString() !== day) return;
    // Remember only the intended operation, never a snapshot of an account.
    const request = { kind, planId: target.id, day: now.toDateString() };
    activeRequest.current = request;
    setPendingAction(kind);
    try {
      const saved = kind === "select" ? await onSelectContext(target.context)
        : await onMarkDone(target.id, kind === "undo", request.day);
      if (activeRequest.current === request && checkOwner()) {
        setFailedSave(saved ? null : request);
      }
    } catch {
      if (activeRequest.current === request && checkOwner()) setFailedSave(request);
    } finally {
      if (activeRequest.current === request) activeRequest.current = null;
      setPendingAction("");
      setToday(new Date());
    }
  }

  const focus = "scroll-mb-32 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200";
  const TopicIcon = contextIcons[selectedContext?.icon] || Sparkles;
  const urgentShortcut = (
    <button className="ph-urgent" type="button" onClick={() => chooseContext("urgent")}>
      <ShieldAlert size={18} aria-hidden="true" />
      {tx(getTodaySupportContext("urgent").label)}
    </button>
  );

  return (
    <>
      <section className="ph-entry ph-today" data-entry-theme={darkMode ? "dark" : "light"}
        data-topic-theme={darkMode ? "dark" : "light"} data-no-translate="true">
        <div className="ph-action-panel" data-urgent={plan?.urgent || undefined}>
          {!plan && (
            <>
              <div className="today-support-intro">
                <div>
                  <p className="ph-eyebrow"><Sparkles size={18} aria-hidden="true" />{tx("Today")}</p>
                  <h2 ref={heading} tabIndex={-1}>{local("What kind of support is needed today?")}</h2>
                  <div className="ph-topic-help">
                    <p className="ph-description">{local("Choose a topic for one practical action.")}</p>
                    {urgentShortcut}
                  </div>
                </div>
                <img className="today-support-art" src="/assets/today-support-family.webp" width="770" height="375" alt="" />
              </div>
              <div className="today-topic-grid ph-topics">
                {todaySupportContexts.map((context) => {
                  const Icon = contextIcons[context.icon] || Heart;
                  const resume = resumeId === context.id;
                  const suggested = (resumeId || recommended?.id) === context.id;
                  const done = context.id !== "urgent" && doneOnDay(profile?.todaySupport, selectTodaySupportPlan(context.id, profile), today);
                  return (
                    <button key={context.id} data-support-topic={context.id} type="button"
                      data-suggestion={suggested ? context.id : undefined} data-done={done || undefined}
                      disabled={Boolean(pendingAction) && context.id !== "urgent"} onClick={() => chooseContext(context.id)}>
                      <span className="ph-topic-icon"><Icon size={20} aria-hidden="true" /></span>
                      <ChevronRight className="today-support-arrow" aria-hidden="true" />
                      {(done || suggested) && (
                        <span className="ph-topic-status">
                          {done ? <CheckCircle2 size={14} aria-hidden="true" /> : null}
                          {local(done ? "Done today" : resume ? "Continue" : "Suggested")}
                        </span>
                      )}
                      <strong>{tx(context.label)}</strong>
                      <span className="ph-topic-helper">{tx(context.helper)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="ph-privacy">{tx("No private notes or symptom details are collected.")}</p>
            </>
          )}
          {plan && (
            <>
              <div className="ph-plan-title">
                <div>
                  <p className="ph-eyebrow"><TopicIcon size={18} aria-hidden="true" />{tx(selectedContext.label)}</p>
                  <h2 ref={heading} tabIndex={-1}>{tx(guidance.title)}</h2>
                </div>
                <div className="ph-plan-links">
                  <button type="button" onClick={changeFocus} className="ph-text-action">
                    <RefreshCcw size={16} aria-hidden="true" />{local("Change focus")}
                  </button>
                  {!plan.urgent && urgentShortcut}
                </div>
              </div>
              <div data-today-action={plan.context} className="mt-4 space-y-4 text-slate-900 dark:text-slate-100">
                {plan.context === "mood" && (
                  <fieldset className="min-w-0">
                    <legend className="sr-only">{tx("Who needs support?")}</legend>
                    <div className="grid gap-2 sm:flex sm:flex-wrap">
                      {moodChoices.map(({ self, label }) => (
                        <label key={label} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cyan-800 dark:focus-within:outline-cyan-200 ${
                          forSelf === self
                            ? "border-cyan-700 bg-cyan-50 text-cyan-900 dark:border-cyan-300 dark:bg-cyan-300/10 dark:text-cyan-100"
                            : "border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800"
                        }`}>
                          <input type="radio" name="mood-support" value={self ? "self" : "her"} checked={forSelf === self}
                            onChange={() => setForSelf(self)} className="h-4 w-4 shrink-0 accent-cyan-800" />
                          {tx(label)}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                <div className="today-support-steps grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
                  <div className="min-w-0 py-1">
                    <h3 className="text-sm font-bold text-cyan-800 dark:text-cyan-200">{tx("Action for right now")}</h3>
                    <p className="mt-1.5 max-w-prose text-base font-semibold leading-relaxed sm:text-lg">{tx(guidance.action)}</p>
                  </div>
                  <blockquote className="rounded-xl border-l-4 border-violet-400 bg-violet-50 px-4 py-3 dark:border-violet-300 dark:bg-violet-300/10">
                    <p className="flex items-center gap-2 text-sm font-bold text-violet-800 dark:text-violet-200">
                      <Quote className="h-4 w-4" aria-hidden="true" />{tx("Say this")}
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed">“{tx(guidance.phrase)}”</p>
                  </blockquote>
                </div>

                <aside className={`flex items-start gap-2.5 rounded-xl px-3 py-3 sm:px-4 ${plan.urgent
                  ? "border border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-400/60 dark:bg-rose-400/10 dark:text-rose-100"
                  : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"}`}>
                  <Eye className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div className="text-sm leading-relaxed">
                    <h3 className="font-bold">{tx("Watch point")}</h3>
                    <p className="mt-0.5 max-w-prose">{tx(guidance.watchPoint)}</p>
                  </div>
                </aside>

                {supportingSelf ? (
                  <div className="space-y-2">
                    <p className="max-w-prose text-sm leading-relaxed">{tx("The National Maternal Mental Health Hotline is also for partners and family. Call or text anytime.")}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5">
                      <a data-return-id="supporter-hotline" href="/partner-dashboard/resources/mental-health?resource=maternal-mental-health-hotline"
                        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-800 px-4 py-3 text-sm font-bold text-white hover:bg-cyan-900 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200 ${focus}`}>
                        {tx("Hotline options")} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                      <a data-return-id="supporter-dads" href="/partner-dashboard/resources/mental-health?resource=dad-support"
                        className={`inline-flex min-h-11 items-center justify-center rounded-lg text-center text-sm font-bold text-cyan-800 underline underline-offset-4 dark:text-cyan-200 ${focus}`}>
                        {tx("Support for dads")}
                      </a>
                    </div>
                  </div>
                ) : <>
                  {plan.urgent ? (
                    <button type="button" data-return-id="today-guide" className="ph-primary ph-today-save"
                      onClick={() => onOpenResource(plan)}>
                      {tx(plan.resource.label)} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  ) : (
                    <div className="ph-save-row">
                      <button type="button" data-return-id={retry ? "today-retry" : "today-complete"}
                        aria-disabled={Boolean(pendingAction)} aria-busy={Boolean(pendingAction)}
                        aria-describedby={retry ? "today-save-error" : undefined}
                        onClick={() => saveAction(plan, retry || saveKind)}
                        className={`ph-today-save ${completedToday || retry ? "ph-secondary" : "ph-primary"}`}>
                        {retry ? <RefreshCcw size={18} aria-hidden="true" /> : <CheckCircle2 size={18} aria-hidden="true" />}
                        {pendingAction ? local("Saving…") : retry ? local("Try again") :
                          needsSelection ? local("Save this choice") :
                          completedToday ? local("Done today · Undo") : tx("Mark done")}
                      </button>
                      <span role="status" className="sr-only">
                        {pendingAction ? local("Saving…") : completedToday ? local("Done today") : ""}
                      </span>
                      {retry && (
                        <p className="ph-action-error" role="alert" id="today-save-error">
                          {local(retry === "select" ? "We couldn’t confirm your choice was saved." :
                            retry === "undo" ? "We couldn’t confirm this action was undone." :
                            "We couldn’t confirm this action was marked done.")}
                        </p>
                      )}
                    </div>
                  )}
                  <p className={`text-sm leading-relaxed ${plan.urgent ? "font-semibold text-rose-800 dark:text-rose-200" : "text-slate-600 dark:text-slate-300"}`}>
                    {local(plan.urgent ? "This guide does not replace emergency or medical care." : "Use this as a practical starting point and contact the care team when you are unsure.")}
                  </p>
                </>}
                {preparation && (
                  <details key={plan.id} className="ph-prep border-t border-slate-200 pt-1 text-sm font-bold text-cyan-800 dark:border-slate-700 dark:text-cyan-200">
                    <summary className={`min-h-11 w-fit cursor-pointer rounded-lg py-3 ${focus}`}>{local("Guides and printable sheet")}</summary>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                      <button type="button" data-return-id="today-guide" onClick={() => onOpenResource(plan)}
                        className={`inline-flex min-h-12 items-center gap-2 rounded-lg py-2 text-start underline underline-offset-4 ${focus}`}>
                        {tx(plan.resource.label)} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                      <PreparationSheetButton className="underline underline-offset-4" pathId={preparation.id} language={language} translateText={tx} />
                      <a href={`/partner-dashboard/resources/path-${preparation.id}`} className={`inline-flex min-h-12 items-center gap-3 rounded-lg underline underline-offset-4 ${focus}`}>
                        {tx(preparation.title)}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                      {plan.context === "prenatal" && (
                        <a className={`inline-flex min-h-11 items-center rounded-lg underline underline-offset-4 ${focus}`} href="/partner-dashboard/module/prenatal/lesson/prenatal-foundations">{tx("Open Prenatal Foundations")}</a>
                      )}
                    </div>
                  </details>
                )}
              </div>
            </>
          )}
          {another && (
            <div className="ph-next-idea" role="status">
              <button type="button" className="ph-text-action" data-optional-idea={another.id}
                disabled={Boolean(pendingAction)} onClick={() => chooseContext(another.id)}>
                {local("One more idea, if you’d like")}: {tx(another.label)}<ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        {onEditPersonalization && (
          <button type="button" className="ph-text-action ph-preferences" disabled={Boolean(pendingAction)}
            onClick={() => { if (checkOwner()) onEditPersonalization(); }}>
            {local("Update preferences")}
          </button>
        )}
      </section>
      {!plan && children}
    </>
  );
}
