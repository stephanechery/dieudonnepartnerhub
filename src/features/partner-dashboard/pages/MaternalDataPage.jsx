import React, { useEffect, useMemo } from "react";
import { useReturningVisit, useVisitState } from "../components/DashboardVisits";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  ChevronDown,
  ExternalLink,
  HeartHandshake,
  Info,
  Footprints,
  MapPinned,
} from "lucide-react";
import {
  maternalHealthSources,
} from "../data/maternalHealthData";
import { evidenceResourcePaths, evidenceResourceTargets } from "../data/evidenceResourcePaths";
import { getResourceSection, findResourceTarget } from "../data/resourcesDashboard";
import FacilitatorPacks from "../components/FacilitatorPacks";
import { evidenceConversations } from "../data/evidenceConversations";
import { evidenceTopics } from "../data/evidenceTopics";
import { viewGroups, matchingFindings } from "../data/maternalViewFindings";
import { evidenceLimit, pathwayForEvidence } from "../data/supportPathways";

const groupOptions = [
  {
    id: "partner",
    routeId: "your-impact",
    label: "Your impact",
    title: "What equipped fathers and support people can change",
    description:
      "These studies show where prepared, continuous support can help. Results vary by family and care setting.",
    Icon: HeartHandshake,
  },
  {
    id: "national",
    routeId: "united-states",
    label: "United States",
    title: "National access, outcomes, and disparities",
    description: "",
    Icon: BarChart3,
  },
  {
    id: "indiana",
    routeId: "indiana",
    label: "Indiana",
    title: "What Hoosier families should know",
    description:
      "Indiana's latest review findings and March of Dimes indicators, with reporting periods shown on every item.",
    Icon: MapPinned,
  },
];

const toneClasses = { cyan: {
  border: "border-slate-200 dark:border-slate-700",
  accent: "text-slate-500 dark:text-slate-400",
  panel: "border-cyan-200 bg-cyan-50/50 text-slate-800 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-slate-200",
} };

const groupForHighlight = (highlightId) =>
  Object.entries(viewGroups).find(([, highlights]) =>
    highlights.some((highlight) => highlight.id === highlightId)
  )?.[0] || "national";

const groupForRoute = (routeSectionId) =>
  groupOptions.find((option) => option.routeId === routeSectionId)?.id || "";

function MaternalDataMap({ activeGroup, onSelectGroup, translateText }) {
  const tx = (value) => translateText(value);
  const activeIndex = Math.max(0, groupOptions.findIndex((option) => option.id === activeGroup));
  const activeOption = groupOptions[activeIndex];

  const mapButtons = groupOptions.map(({ id, label, Icon }, index) => {
    const active = activeGroup === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectGroup(id)}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-12 min-w-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
          active
            ? "border-cyan-300 bg-cyan-50 text-cyan-950 ring-1 ring-cyan-200 dark:border-cyan-400/60 dark:bg-cyan-400/10 dark:text-cyan-100 dark:ring-cyan-400/20"
            : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800"
        }`}
      >
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
          active
            ? "border-cyan-400 bg-cyan-400 text-slate-950"
            : "border-slate-300 text-slate-500 dark:border-slate-600 dark:text-slate-400"
        }`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1 leading-snug">{tx(label)}</span>
        <span className="text-xs font-black tabular-nums text-slate-400 dark:text-slate-500" aria-hidden="true">
          {index + 1}
        </span>
      </button>
    );
  });

  return (
    <>
      <details className="group rounded-2xl border border-slate-200 bg-white lg:hidden dark:border-slate-700 dark:bg-slate-800">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 font-black text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-slate-100">
          <BookOpen className="h-5 w-5 shrink-0 text-cyan-500 dark:text-cyan-300" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            {tx(activeOption.label)}
          </span>
          <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </summary>
        <nav aria-label={tx("Choose a data view")} className="space-y-2 border-t border-slate-200 p-3 dark:border-slate-700">
          {mapButtons}
        </nav>
      </details>

      <nav
        aria-label={tx("Choose a data view")}
        className="hidden grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 lg:grid dark:border-slate-700 dark:bg-slate-800"
      >
        {mapButtons}
      </nav>
    </>
  );
}

const actionSurface = "rounded-xl border border-l-4 border-teal-200 border-l-teal-600 bg-teal-50 dark:border-teal-800 dark:border-l-teal-400 dark:bg-teal-950";

function DataHighlight({ highlight, expanded, onToggle, translateText }) {
  const tx = (value) => translateText(value);
  const tone = toneClasses[highlight.tone] || toneClasses.cyan;
  const panelId = `maternal-data-panel-${highlight.id}`;
  const resourceSection = getResourceSection(highlight.target ? "practical-support" : evidenceResourcePaths[highlight.id]);
  const resource = findResourceTarget(resourceSection.id, highlight.target || evidenceResourceTargets[highlight.id]);
  const pathway = pathwayForEvidence(highlight.id);
  const example = evidenceConversations[highlight.id];
  const comparison = highlight.id === "indiana-racial-disparity" ? ["13%", "21%"] : highlight.id === "indiana-medicaid-disparity" ? ["40%", "65%"] : null;

  const helpLink = (<a data-return-id={`evidence-help-${highlight.id}`} href={`/partner-dashboard/resources/${resourceSection.id}?resource=${resource.id}`} onClick={() => {
              const returnUrl = new URL(window.location.href);
              returnUrl.searchParams.set("highlight", highlight.id);
              window.history.replaceState(window.history.state, "", returnUrl);
            }} className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-cyan-800 underline underline-offset-4 dark:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {tx("Find help")}: {tx(resource.title)} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>);
  return (
    <article
      id={`maternal-highlight-${highlight.id}`}
      data-evidence-card=""
      className="scroll-mt-28 min-w-0 rounded-2xl border border-slate-300 bg-white dark:border-slate-500 dark:bg-slate-900"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        className={`rounded-t-2xl border-b border-slate-200 bg-slate-50 dark:border-slate-600 dark:bg-slate-800 grid min-h-24 w-full gap-3 px-4 py-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,0.7fr)_auto] sm:items-center sm:gap-5 sm:px-5 dark:hover:bg-slate-700` }
      >
        <span className="min-w-0">
          <span className={`block text-xs font-medium leading-relaxed ${tone.accent}`}>
            {tx(highlight.scope)}
          </span>
          <span className="mt-1 block max-w-prose text-base font-semibold leading-snug text-slate-950 dark:text-white">{tx(highlight.title)}</span>
        </span>
        <span className="evidence-stat flex items-end justify-between gap-4">
          <span className="min-w-0">
            {comparison ? <span className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,6.25rem),1fr))] gap-3">
              <span><span className="block text-3xl font-bold tabular-nums tracking-tight text-slate-950 dark:text-white">{comparison[0]}</span><span className="mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-300">{tx("Share of live births")}</span></span>
              <span><span className="block text-3xl font-bold tabular-nums tracking-tight text-slate-950 dark:text-white">{comparison[1]}</span><span className="mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-300">{highlight.id === "indiana-medicaid-disparity" ? tx("Share of reviewed deaths with a recorded delivery") : tx("Share of pregnancy-associated deaths")}</span></span>
            </span> : <>
            <span className="block text-xl font-bold tabular-nums tracking-tight text-slate-950 sm:text-2xl dark:text-white">
              {tx(highlight.value)}
            </span>
            <span className="mt-1 block text-xs font-bold leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {tx(highlight.unit)}
            </span>
            </>}
            {comparison && <span className="mt-2 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">{tx(highlight.unit)}</span>}
          </span>

        </span>
        <span className="evidence-disclosure flex items-center gap-2 text-xs font-semibold text-cyan-800 dark:text-cyan-200">{tx(expanded ? "Hide details" : "View details")}<ChevronDown className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`} aria-hidden="true" /></span>
      </button>
      <div className="px-4 pb-3 pt-2 sm:px-5">
        <p className="max-w-prose text-sm leading-relaxed text-slate-700 dark:text-slate-200">{tx(highlight.detail)}</p>
        {(comparison || highlight.id === "indiana-overview" || highlight.id === "national-overview" || (highlight.limitation && !expanded)) && <p className="mt-1 max-w-prose text-xs leading-relaxed text-slate-600 dark:text-slate-300">{tx(comparison ? "These shares describe different populations, not individual risk." : highlight.limitation || "National and Indiana death counts use different definitions and time windows.")}</p>}
            {!expanded && <div data-resource-action="" className={actionSurface+" mt-3 flex items-center gap-2 px-3"}><Footprints aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-800 dark:text-teal-200"/>{helpLink}</div>}
      </div>
      {expanded && (
        <div id={panelId} className="evidence-panel grid gap-5 px-4 pb-5 sm:px-5 lg:grid-cols-2 lg:gap-4">
          <div className="rounded-xl border border-slate-300 bg-slate-100 p-4 dark:border-slate-600 dark:bg-slate-800">
          <h4 className="text-sm font-black flex items-center gap-2 text-slate-900 dark:text-white"><Info aria-hidden="true" className="h-4 w-4 shrink-0"/>{tx("What this does not prove")}</h4>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-300">{highlight.limitation ? tx(highlight.limitation) : tx(evidenceLimit(highlight))}</p>
          </div>
          <div data-resource-action="" className={actionSurface+" p-4"}>
            <h4 className="text-sm font-bold flex items-center gap-2 text-slate-900 dark:text-white"><Footprints aria-hidden="true" className="h-4 w-4 shrink-0"/>{tx("One next step")}</h4>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-700 dark:text-slate-200">{tx(highlight.supportAction)}</p>

            {helpLink}
            {pathway && <a data-return-id={`evidence-path-${highlight.id}`} href={`/partner-dashboard/resources/path-${pathway.id}`} onClick={() => {
              const returnUrl = new URL(window.location.href);
              returnUrl.searchParams.set("highlight", highlight.id);
              window.history.replaceState(window.history.state, "", returnUrl);
            }} className="block min-h-11 rounded-lg py-3 text-sm text-slate-600 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500 dark:text-slate-300">{tx("Make a support plan")}: {tx(pathway.title)}</a>}
            {example && <details className="border-t border-teal-700/20 dark:border-teal-200/25">
              <summary className="min-h-11 cursor-pointer rounded-lg py-3 text-sm font-semibold text-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:text-teal-100 dark:focus-visible:outline-cyan-200">
                {tx("What could I say?")}<span className="sr-only"> {tx(highlight.title)}</span>
              </summary>
              <blockquote className="max-w-prose border-l-2 border-teal-600 pl-3 text-base leading-relaxed text-slate-900 dark:border-teal-300 dark:text-slate-100">“{tx(example)}”</blockquote>
            </details>}
          </div>
          <div className="col-span-full border-t border-slate-200 dark:border-slate-600">
            <h4 className="pt-3 text-sm font-bold">{tx("Source details")}</h4>
          <a
            href={highlight.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-xs font-bold text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-slate-300 dark:hover:text-cyan-200"
          >
            {tx(highlight.source.label)}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <p className="pb-3 text-xs text-slate-500 dark:text-slate-400">{tx("Source link checked")}: <time dateTime={highlight.source.checkedOn}>{highlight.source.checkedOn}</time></p>
          </div>
        </div>
      )}
    </article>
  );
}

export default function MaternalDataPage({
  initialHighlightId = "",
  routeSectionId = "",
  onNavigateSection = () => {},
  translateText = (value) => value,
}) {
  const tx = (value) => translateText(value);
  const returning = useReturningVisit();
  const activeGroup = groupForRoute(routeSectionId) || groupForHighlight(initialHighlightId);
  const [expandedIds, setExpandedIds] = useVisitState("evidence.open", initialHighlightId ? [initialHighlightId] : []);
  const [showMore, setShowMore] = useVisitState("evidence.showMore", Boolean(initialHighlightId));
  const [topic, setTopic] = useVisitState("evidence.topic", "All topics");
  const currentOption = groupOptions.find((option) => option.id === activeGroup) || groupOptions[1];
  const highlights = useMemo(() => {
    const first = activeGroup === "national"
      ? ["national-overview", "national-racial-disparity", "national-postpartum-depression"]
      : activeGroup === "indiana"
        ? ["indiana-overview", "indiana-racial-disparity", "indiana-prenatal-care"] : ["partner-listening", "partner-breastfeeding", "partner-labor-support"];
    const all = viewGroups[activeGroup] || [];
    return [...first.map(id => all.find(item => item.id === id)).filter(Boolean), ...all.filter(item => !first.includes(item.id))];
  }, [activeGroup]);
  const filtered = matchingFindings(highlights, topic);
  const visibleHighlights = showMore || topic !== "All topics" ? filtered : filtered.slice(0, 3);
  const allExpanded = visibleHighlights.length > 0 && visibleHighlights.every(item => expandedIds.includes(item.id));

  useEffect(() => {
    if (returning || !initialHighlightId) return;
    const frame = window.requestAnimationFrame(() => {
      const finding = document.getElementById(`maternal-highlight-${initialHighlightId}`);
      finding?.querySelector("button")?.focus({ preventScroll: true });
      finding?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialHighlightId, returning]);

  const selectGroup = (groupId) => {
    if (groupId === activeGroup) return;
    const option = groupOptions.find(({ id }) => id === groupId);
    if (!option) return;
    onNavigateSection(option.routeId);
  };

  const activeIndex = Math.max(0, groupOptions.findIndex((option) => option.id === activeGroup));
  const previousOption = groupOptions[activeIndex - 1];
  const nextOption = groupOptions[activeIndex + 1];

  return (
    <div className="maternal-summary-view space-y-4 sm:space-y-5">
      <section className="space-y-3">
        <div className="grid gap-3 lg:grid-cols-1 lg:items-start">
          <div className="min-w-0">
            <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              {tx("Understand the data. Take action.")}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {tx("Evidence, a practical action, and the right next contact.")}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">{tx("Choose a data view")}</p>
          <MaternalDataMap
            activeGroup={activeGroup}
            onSelectGroup={selectGroup}
            translateText={translateText}
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <div className="min-w-0">
                <h3 id="maternal-data-group-heading" className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {tx(currentOption.label)}
                </h3>
              </div>
            </div>
            <label className="flex min-w-0 flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 sm:ml-auto dark:text-slate-300">{tx("Evidence topic")}
              <select aria-label={tx("Evidence topic")} value={topic} onChange={event => setTopic(event.target.value)} className="min-h-11 min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500">
                <option value="All topics">{tx("All topics")}</option>
                {Object.keys(evidenceTopics).map(key => <option key={key} value={key}>{tx(key)}</option>)}
              </select>
            </label>
            {showMore && visibleHighlights.length > 0 && <button
              type="button"
              onClick={() => { setExpandedIds(allExpanded ? [] : visibleHighlights.map((highlight) => highlight.id)); }}
              className="min-h-11 shrink-0 rounded-lg px-2 text-xs font-bold text-cyan-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-cyan-200"
            >
              {tx(allExpanded ? "Collapse all" : "Expand all")}
            </button>}
          </div>
        </div>
      </section>

      <section aria-labelledby="maternal-data-group-heading">
        {!showMore && topic === "All topics" && <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">{tx("Start with three findings. Open one for context and a practical next step.")}</p>}
        <div className="maternal-evidence-list grid gap-5">
          {!visibleHighlights.length && <p role="status" className="p-4 text-sm">{tx("No findings for this topic in this view.")} <button type="button" onClick={() => setTopic("All topics")} className="min-h-11 px-2 font-bold underline">{tx("All topics")}</button></p>}
          {visibleHighlights.map((highlight) => (
            <DataHighlight
              key={highlight.id}
              highlight={highlight}
              expanded={expandedIds.includes(highlight.id)}
              onToggle={() => setExpandedIds((current) =>
                current.includes(highlight.id)
                  ? current.filter((id) => id !== highlight.id)
                  : [highlight.id]
              )}
              translateText={translateText}
            />
          ))}
        </div>
        {topic === "All topics" && highlights.length > 3 && <button type="button" aria-expanded={showMore} onClick={() => {setShowMore(!showMore); if(showMore) setExpandedIds([]);}} className="mt-3 min-h-11 rounded-lg px-3 text-sm font-bold text-cyan-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500 dark:text-cyan-200">{tx(showMore ? "Show less" : "More evidence")} ({highlights.length - 3})</button>}
      </section>

      <FacilitatorPacks translateText={translateText} />

      <nav aria-label={tx("Guide Map")} className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
        <button
          type="button"
          disabled={!previousOption}
          onClick={() => previousOption && selectGroup(previousOption.id)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-black text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {tx("Previous")}
        </button>
        <button
          type="button"
          disabled={!nextOption}
          onClick={() => nextOption && selectGroup(nextOption.id)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-800 dark:bg-cyan-300 dark:text-slate-950 px-3 text-sm font-black text-white transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {tx("Next")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>

      <details className="group rounded-2xl border border-slate-200 bg-slate-50 text-sm leading-relaxed text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-black text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-white">
          {tx("How to read and compare these numbers")}
          <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="space-y-3 border-t border-slate-200 px-4 pb-4 pt-3 dark:border-slate-700">
          <p>
            {tx("Access figures use the 2026 March of Dimes report where indicated. Older findings retain their original reporting periods. Study results and professional guidance are not individual outcome guarantees.")}
          </p>
          <p>
            {tx("National maternal mortality counts deaths during pregnancy or within 42 days from causes related to or aggravated by pregnancy. Indiana pregnancy-associated data include deaths from any cause during pregnancy or within one year. These measures should not be compared directly.")}
          </p>
          <p className="font-semibold">
            {tx("Data describes populations, not an individual's risk. This platform does not diagnose. Contact the care team for concerning symptoms and call emergency services for immediate danger.")}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={maternalHealthSources.hearHer.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-xs font-black text-slate-700 hover:border-cyan-300 hover:text-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-200"
            >
              {tx("Open CDC warning signs and support guidance")}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </details>
    </div>
  );
}
