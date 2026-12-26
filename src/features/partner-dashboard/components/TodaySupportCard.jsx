import React, { useEffect, useMemo, useRef, useState } from "react";
import { useVisitState } from "./DashboardVisits";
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
  supporterCheckIn,
  todaySupportContexts,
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

const isSameLocalDay = (first, second = new Date()) => {
  const parsed = new Date(first);
  return !Number.isNaN(parsed.getTime()) && parsed.toDateString() === second.toDateString();
};

export default function TodaySupportCard({
  children,
  profile,
  onSelectContext = () => Promise.resolve(),
  onMarkDone = () => Promise.resolve(),
  onOpenResource = () => {},
  darkMode = false,
  language = "en",
  translateText = (value) => value,
}) {
  const tx = (value) => translateText(value);
  const storedPlan = getTodaySupportPlan(profile?.todaySupport?.currentPlanId);
  const [planId, setPlanId] = useVisitState("today.plan", "");
  const [pendingAction, setPendingAction] = useState("");
  const [error, setError] = useState("");
  const heading = useRef(null);
  const plan = getTodaySupportPlan(planId);
  const [forSelf, setForSelf] = useVisitState("today.forSelf", false);
  const supportingSelf = plan?.context === "mood" && forSelf;
  const guidance = supportingSelf ? supporterCheckIn : plan;
  const showPicker = !plan;
  const moveFocus = useRef(false);
  useEffect(() => {
    if (moveFocus.current) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
      moveFocus.current = false;
    }
  }, [planId]);
  const selectedContext = plan ? getTodaySupportContext(plan.context) : null;
  const preparation = !supportingSelf && plan && preparationForContext(plan.context);
  const completedToday = useMemo(
    () =>
      Boolean(plan) &&
      (profile?.todaySupport?.recentCompletions || []).some(
        (completion) =>
          completion.planId === plan.id && isSameLocalDay(completion.completedAt)
      ),
    [plan, profile?.todaySupport?.recentCompletions]
  );

  const chooseContext = async (contextId) => {
    const nextPlan = selectTodaySupportPlan(contextId, profile);
    setPendingAction(contextId);
    setError("");
    // A slow or failed profile save must never hide the urgent action or guide.
    moveFocus.current = true;
    setPlanId(nextPlan.id);
    try {
      await onSelectContext(contextId);
    } catch {
      setError(tx("We could not save that choice. Please try again."));
    } finally {
      setPendingAction("");
    }
  };

  const markDone = async () => {
    setPendingAction("done");
    setError("");
    try {
      await onMarkDone();
    } catch {
      setError(tx("We could not save that update. Please try again."));
    } finally {
      setPendingAction("");
    }
  };

  const cardTone = darkMode
    ? "border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/45 shadow-xl"
    : "border-cyan-200 bg-gradient-to-br from-white via-cyan-50/70 to-indigo-50 shadow-sm";
  const focus = "scroll-mb-32 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200";
  const TopicIcon = contextIcons[selectedContext?.icon] || Sparkles;

  return (
    <>
    <section data-topic-theme={darkMode ? "dark" : "light"} className={`overflow-hidden rounded-[1.75rem] border p-4 shadow-sm sm:p-5 ${cardTone}`}>
      <div className={showPicker ? "today-support-intro" : "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between"}>
        <div className="min-w-0">
          <p className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>
            <TopicIcon className="h-4 w-4" aria-hidden="true" /> {tx(selectedContext?.label || "Today")}
          </p>
          <h2 ref={heading} tabIndex={-1} className={`mt-2 scroll-mt-20 text-2xl font-black tracking-tight sm:text-3xl ${darkMode ? "text-white" : "text-slate-950"}`}>
            {tx(showPicker ? "What kind of support is needed today?" : guidance.title)}
          </h2>
          {showPicker && <p className={`mt-2 max-w-3xl text-sm leading-relaxed sm:text-base ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            {tx("Choose the closest situation. We will give you one useful action for right now.")}
          </p>}
        </div>

        {(showPicker) && (
          <img className="today-support-art" src="/assets/today-support-family.webp" width="770" height="375" alt="" />
        )}
        {plan && (
          <button
            type="button"
            onClick={() => {
              moveFocus.current = true;
              setForSelf(false);
              setPlanId("");
              setError("");
            }}
            className={`inline-flex min-h-11 max-w-full self-start items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 ${
              darkMode
                ? "border-cyan-300/25 bg-cyan-300/10 text-cyan-100 hover:bg-cyan-300/15 focus-visible:ring-offset-slate-900"
                : "border-cyan-200 bg-white text-cyan-800 hover:bg-cyan-50 focus-visible:ring-offset-white"
            }`}
          >
            <RefreshCcw className="h-4 w-4" aria-hidden="true" />
            {tx("Change context")}
          </button>
        )}
      </div>

      {showPicker ? (
        <div className="mt-5">
          <div className="today-topic-grid grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
            {todaySupportContexts.map((context) => {
              const Icon = contextIcons[context.icon] || Heart;
              const isPending = pendingAction === context.id;
              return (
                <button
                  key={context.id}
                  data-support-topic={context.id}
                  type="button"
                  disabled={Boolean(pendingAction)}
                  onClick={() => chooseContext(context.id)}
                  className={`group min-h-[6.75rem] rounded-2xl border p-3 text-left transition sm:min-h-[8.25rem] sm:p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70 ${
                    darkMode
                      ? "border-white/10 bg-white/[0.045] text-white hover:border-cyan-300/40 hover:bg-cyan-300/10 focus-visible:ring-offset-slate-900"
                      : "border-slate-200 bg-white/90 text-slate-950 hover:border-cyan-300 hover:bg-cyan-50 focus-visible:ring-offset-white"
                  } ${context.id === "urgent" ? darkMode ? "border-rose-400/30" : "border-rose-200" : ""}`}
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${
                    context.id === "urgent"
                      ? darkMode ? "bg-rose-400/15 text-rose-200" : "bg-rose-50 text-rose-700"
                      : darkMode ? "bg-cyan-300/10 text-cyan-200" : "bg-cyan-50 text-cyan-700"
                  }`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ChevronRight className="today-support-arrow" aria-hidden="true" />
                  <span className="mt-2.5 block text-sm font-black leading-tight sm:mt-3">{tx(context.label)}</span>
                  <span className={`mt-1 block text-xs leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                    {isPending ? tx("Building your plan...") : tx(context.helper)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className={`mt-4 text-xs font-semibold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            {tx("No private notes or symptom details are collected.")}
          </p>
        </div>
      ) : (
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
            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              <button
                type="button" data-return-id="today-guide"
                onClick={() => onOpenResource(plan)}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-800 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-cyan-900 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200 ${focus}`}
              >
                {tx(plan.resource.label)} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              {preparation && <PreparationSheetButton className="justify-center" pathId={preparation.id} language={language} translateText={tx} />}
              <button
                type="button"
                disabled={Boolean(pendingAction) || storedPlan?.id !== plan.id || completedToday}
                onClick={markDone}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold enabled:hover:bg-slate-50 disabled:cursor-default sm:ml-auto dark:border-slate-600 dark:bg-slate-800 dark:enabled:hover:bg-slate-700 ${focus}`}
              >
                <CheckCircle2 aria-hidden="true" className={`h-4 w-4 shrink-0 ${completedToday ? "text-emerald-700 dark:text-emerald-300" : ""}`} />
                {completedToday ? tx("Done today") : pendingAction === "done" ? tx("Saving...") : tx("Mark done")}
              </button>
            </div>
            <p className={`text-sm leading-relaxed ${plan.urgent ? "font-semibold text-rose-800 dark:text-rose-200" : "text-slate-600 dark:text-slate-300"}`}>
              {tx(plan.urgent ? "This guide does not replace emergency or medical care." : "Use this as a practical starting point and contact the care team when you are unsure.")}
            </p>
          </>}
          {preparation && (
            <details className="border-t border-slate-200 pt-1 text-sm font-bold text-cyan-800 dark:border-slate-700 dark:text-cyan-200">
              <summary className={`min-h-11 w-fit cursor-pointer rounded-lg py-3 ${focus}`}>{tx("Prepare for what comes next")}</summary>
              <div className="flex flex-wrap gap-x-6">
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
      )}

      <p className={`mt-3 text-sm font-bold empty:mt-0 ${darkMode ? "text-rose-200" : "text-rose-700"}`} role="status" aria-live="polite">
        {error}
      </p>
    </section>
    {showPicker && children}
    </>
  );
}
