import React, { useState } from "react";
import { useVisitState } from "./DashboardVisits";
import { ArrowRight, Bookmark, CalendarDays, ChevronDown } from "lucide-react";
import { partnerInteractiveGuides } from "../data/interactiveGuides";
import { guideHref, resourceLink } from "../data/partnerConnections";
import useSavedResources from "../hooks/useSavedResources";
import { guideBookmarks } from "../utils/guideProgress";
import { readTopic, saveTopic, weeklyAction, weeklyTopics } from "../utils/weeklySupport";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200";
const link = `flex min-h-11 items-center justify-between gap-3 rounded-lg py-2 text-sm font-bold text-cyan-800 hover:underline dark:text-cyan-200 ${focus}`;

function SavedList({ title, items, empty, destination, action, translateText: tx }) {
  const [expanded, setExpanded] = useVisitState(`weekly.list.${destination}`, false);
  const visibleItems = expanded ? items : items.slice(0, 3);
  return (
    <section className="min-w-0">
      <h3 className="flex items-center gap-2 text-base font-bold">
        <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
        {title}
      </h3>
      {items.length ? (
        <ul className="mt-1 divide-y divide-slate-200 dark:divide-slate-700">
          {visibleItems.map(({ title, href, detail }) => (
            <li key={href}>
              <a className={link} href={href}>
                <span>{title}{detail && <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">{detail}</span>}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{empty}</p>
          <a className={link} href={destination}>{action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
        </>
      )}
      {items.length > 3 && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
          className={`min-h-11 rounded-lg text-sm font-bold text-cyan-800 underline dark:text-cyan-200 ${focus}`}>
          {expanded ? tx("Show less") : tx("View all")} ({items.length})<span className="sr-only">: {title}</span>
        </button>
      )}
    </section>
  );
}

function WeeklyPanel({ scope, translateText: tx }) {
  const [remembered, setRemembered] = useState(() => readTopic(scope));
  const [topic, setTopic] = useVisitState("weekly.topic", remembered);
  const [failed, setFailed] = useState(false);
  const saved = useSavedResources(scope);
  const plan = weeklyAction(topic);
  const selectedTitle = weeklyTopics.find(item => item.id === topic)?.title || "Off";
  const bookmarks = guideBookmarks(scope, partnerInteractiveGuides)
    .filter(item => item.completed < item.guide.sectionIds.length)
    .map(({ guide, lastSection, completed, position }) => ({
      title: tx(guide.title),
      href: guideHref(guide.id, lastSection),
      detail: `${tx("Section")} ${position}/${guide.sectionIds.length} · ${tx("Completed")}: ${completed}/${guide.sectionIds.length}`,
    }));

  function remember(value) {
    const success = saveTopic(scope, value);
    setFailed(!success);
    if (success) setRemembered(value);
  }

  return (
    <div className="border-t border-slate-200 p-4 sm:p-5 dark:border-slate-700">
      <p id="device-note" className="mb-4 max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {tx("Anyone using this browser can see saved items. They do not sync to your account.")}
      </p>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <div>
          <label className="block font-bold" htmlFor="support-topic">{tx("Weekly suggestion (optional)")}</label>
          <div className="relative mt-2">
            {/* The native picker handles input. Its visible label can wrap at large text sizes. */}
            <select id="support-topic" aria-describedby="device-note" value={topic}
              onChange={event => {
                const next = event.target.value;
                setTopic(next);
                if (remembered) remember(next);
              }}
              className="peer absolute inset-0 h-full w-full cursor-pointer text-base opacity-0">
              <option value="">{tx("Off")}</option>
              {weeklyTopics.map(item => <option key={item.id} value={item.id}>{tx(item.title)}</option>)}
            </select>
            <span aria-hidden="true" className="pointer-events-none flex min-h-12 items-center justify-between gap-2 rounded-xl border border-slate-400 bg-white px-3 py-2 text-base peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan-800 dark:border-slate-500 dark:bg-slate-900 dark:peer-focus-visible:outline-cyan-200">
              {tx(selectedTitle)}<ChevronDown className="h-4 w-4 shrink-0" />
            </span>
          </div>
          {(topic || remembered) && (
            <label className="flex min-h-11 cursor-pointer items-center gap-2 py-2 text-sm">
              <input type="checkbox" checked={Boolean(remembered)}
                onChange={event => remember(event.target.checked ? topic : "")}
                className={`h-5 w-5 shrink-0 accent-cyan-800 ${focus}`} />
              {tx("Remember this choice in this browser")}
            </label>
          )}
          {failed && <p role="alert" className="mt-1 text-sm font-semibold">{tx("Could not update this browser’s saved choice.")}</p>}
        </div>
        <div aria-live="polite" aria-atomic="true" className="rounded-xl bg-cyan-50 p-3 text-sm leading-relaxed text-slate-800 dark:bg-cyan-300/10 dark:text-slate-100">
          {plan ? <>
            <h3 className="mb-1 text-base font-bold">{tx(plan.title)}</h3>
            <p>{tx(plan.action)}</p>
            <a className={link} href={guideHref(plan.resource.guideId, plan.resource.sectionId)}>
              {tx(plan.resource.label)}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </> : <p>{tx("Choose a stage for one practical idea each Monday. No dates or medical details needed.")}</p>}
        </div>
      </div>
      <div className="mt-4 grid gap-4 border-t border-slate-200 pt-4 md:grid-cols-2 md:gap-6 dark:border-slate-700">
        <SavedList translateText={tx} title={tx("Unfinished guides")} items={bookmarks} empty={tx("Open a guide to pick it up here later.")}
          destination="/partner-dashboard/guides" action={tx("Guides")} />
        <SavedList translateText={tx} title={tx("Saved help")} items={[...saved.ids].reverse().map(resourceLink).filter(Boolean).map(item => ({ ...item, title: tx(item.title) }))}
          empty={tx(saved.available ? "No saved resources yet. Open a category and choose Save on this device." : "Saving is unavailable in this browser. You can still open every resource.")}
          destination="/partner-dashboard/resources" action={tx("Resources")} />
      </div>
    </div>
  );
}

export default function WeeklySupport({ scope, translateText }) {
  const [hasOpened, setHasOpened] = useVisitState("weekly.opened", false);
  return (
    <details onToggle={event => { if (event.currentTarget.open) setHasOpened(true); }} data-weekly-support="" data-no-translate="true"
      className="group rounded-2xl border border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
      <summary className={`flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold sm:text-base ${focus}`}>
        <CalendarDays aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-800 dark:text-cyan-200" />
        <span className="flex-1">{translateText("This week & saved items")}</span>
        <ChevronDown className="h-5 w-5 shrink-0 group-open:rotate-180" aria-hidden="true" />
      </summary>
      {hasOpened && <WeeklyPanel scope={scope} translateText={translateText} />}
    </details>
  );
}
