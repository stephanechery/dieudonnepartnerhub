import React, { useEffect } from "react";
import { ArrowRight, ExternalLink, Phone, MessageCircle, AlertTriangle } from "lucide-react";
import { resourceSections, resourceRegion } from "../data/resourcesDashboard";
import useSavedResources from "../hooks/useSavedResources";
import SupportPathways from "../components/SupportPathways";
import ResourceSearch, { ResourceCardGrid } from "../components/ResourceSearch";
import { useReturningVisit } from "../components/DashboardVisits";
import { supportPathways } from "../data/supportPathways";
import { resourceContactDetails } from "../data/resourceContactDetails";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200";

function ActionLink({ action, resourceId, translateText }) {
  const external = action.kind === "external";
  const Icon = action.kind === "call" ? Phone : action.kind === "text" ? MessageCircle : ExternalLink;
  return <a data-return-id={`resource-action-${resourceId}-${action.href}`} href={action.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
    className={`inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold ${focus} ${action.kind === "call" ? "border-cyan-800 bg-cyan-800 text-white dark:border-cyan-300 dark:bg-cyan-300 dark:text-slate-950" : "border-slate-300 text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-700"}`}>
    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="min-w-0">{translateText(action.label)}</span>
  </a>;
}

function ResourceCard({ resource, translateText, saved, onToggleSave, savingAvailable }) {
  const tx = translateText;
  const contact = resourceContactDetails[resource.id];
  return <article id={`resource-${resource.id}`} tabIndex={-1} className={`scroll-mt-6 min-w-0 self-start [overflow-wrap:anywhere] rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800 ${focus}`}>
    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{tx(resourceRegion(resource))}</p>
    <h3 className="mt-2 text-lg font-black leading-snug text-slate-950 dark:text-white">{tx(resource.title)}</h3>
    <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tx(resource.description)}</p>
    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      {resource.actions.map(action => <ActionLink key={`${action.href}-${action.label}`} action={action} resourceId={resource.id} translateText={tx} />)}
    </div>
    <button type="button" aria-pressed={saved} disabled={!savingAvailable} onClick={() => onToggleSave(resource.id)} className={`mt-2 min-h-11 rounded-lg text-xs font-bold text-cyan-800 underline disabled:opacity-50 dark:text-cyan-200 ${focus}`}>{tx(saved ? "Remove from saved" : "Save on this device")}<span className="sr-only">: {tx(resource.title)}</span></button>
    {contact && <details className="mt-3 border-t border-slate-100 dark:border-slate-700">
      <summary className={`min-h-11 cursor-pointer rounded-lg py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 ${focus}`}>{tx("Before you contact")}<span className="sr-only">: {tx(resource.title)}</span></summary>
      <dl className="space-y-3 pb-3 text-sm leading-relaxed">
        <div><dt className="font-semibold text-slate-900 dark:text-white">{tx("Who it supports")}</dt><dd className="mt-1 text-slate-600 dark:text-slate-300">{tx(contact.audience)}</dd></div>
        <div><dt className="font-semibold text-slate-900 dark:text-white">{tx("What to have ready")}</dt><dd className="mt-1 text-slate-600 dark:text-slate-300">{tx(contact.ready)}</dd></div>
        <div><dt className="font-semibold text-slate-900 dark:text-white">{tx("What to expect")}</dt><dd className="mt-1 text-slate-600 dark:text-slate-300">{tx(contact.expectation)}</dd></div>
        <div className="rounded-lg border-l-4 border-violet-400 bg-violet-50 px-3 py-2 dark:border-violet-300 dark:bg-violet-300/10">
          <dt className="font-semibold text-violet-800 dark:text-violet-200">{tx("What you could say")}</dt>
          <dd className="mt-1 text-slate-900 dark:text-slate-100">“{tx(contact.phrase)}”</dd>
        </div>
      </dl>
    </details>}
    <details className="mt-3 border-t border-slate-100 pt-1 dark:border-slate-700">
      <summary className={`min-h-11 cursor-pointer rounded-lg py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 ${focus}`}>{tx("Source details")}</summary>
      <a data-return-id={`resource-source-${resource.id}`} href={resource.source.href} target={resource.source.kind === "external" ? "_blank" : undefined} rel={resource.source.kind === "external" ? "noopener noreferrer" : undefined} className={`inline-flex min-h-11 items-center text-xs leading-relaxed text-cyan-800 underline dark:text-cyan-200 ${focus}`}>{tx(resource.source.label)}</a>
      {(contact?.checkedOn || resource.source.checkedOn) && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{tx("Last checked")}: <time dateTime={contact?.checkedOn || resource.source.checkedOn}>{contact?.checkedOn || resource.source.checkedOn}</time></p>}
      {resource.source.serviceLanguages && <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{tx(resource.source.serviceLanguages)}</p>}
      {resource.source.kind === "external" && <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{tx("Confirm hours, eligibility and service languages with the provider.")}</p>}
    </details>
  </article>;
}

export default function ResourcesDashboardPage({ routeSectionId = "", initialResourceId = "", savedScope = "device", onNavigateSection = () => {}, translateText = value => value, language = "en" }) {
  const tx = translateText;
  const activeSection = resourceSections.find(({ id }) => id === routeSectionId);
  const saved = useSavedResources(savedScope);
  const savedView = routeSectionId === "saved";
  const pathView = routeSectionId === "pathways" || supportPathways.some(path => `path-${path.id}` === routeSectionId);
  const targetId = activeSection?.resources.find(item => item.id === initialResourceId)?.id || "";
  const returning = useReturningVisit();
  useEffect(() => {
    if (returning || !targetId) return;
    const frame = window.requestAnimationFrame(() => {
      const node = document.getElementById(`resource-${targetId}`);
      node?.scrollIntoView({ block: "start", behavior: "auto" });
      node?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [routeSectionId, targetId, returning]);

  const selectSection = id => {
    onNavigateSection(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const items = activeSection?.resources || [];
  const ordered = [...items].sort((a, b) => Number(b.id === targetId) - Number(a.id === targetId));
  return <div className="space-y-4 sm:space-y-6">
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">{tx("Find the right next contact")}</h2>
        <p className="mt-1 max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tx("Choose what is happening, then open the safest verified next step.")}</p></div>
      {activeSection?.id !== "urgent-help" && <button onClick={() => selectSection("urgent-help")} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-rose-200 px-3 text-sm font-bold text-rose-800 dark:border-rose-400/30 dark:text-rose-200 ${focus}`}><AlertTriangle className="h-4 w-4" aria-hidden="true" />{tx("Urgent help")}</button>}
    </header>
    <nav aria-label={tx("Resource tools")} className="flex flex-wrap gap-x-5 gap-y-1 border-b border-slate-200 pb-2 dark:border-slate-700">
      <button onClick={() => selectSection("")} aria-current={!routeSectionId || activeSection ? "page" : undefined} className={`min-h-11 rounded-lg text-sm font-bold text-slate-700 aria-[current=page]:underline aria-[current=page]:underline-offset-8 dark:text-slate-200 ${focus}`}>{tx("All resources")}</button>
      <button onClick={() => selectSection("pathways")} aria-current={pathView ? "page" : undefined} className={`min-h-11 rounded-lg text-sm font-bold text-cyan-800 aria-[current=page]:underline aria-[current=page]:underline-offset-8 dark:text-cyan-200 ${focus}`}>{tx("Make a support plan")}</button>
      <button onClick={() => selectSection("saved")} aria-current={savedView ? "page" : undefined} className={`min-h-11 rounded-lg text-sm font-bold text-cyan-800 aria-[current=page]:underline aria-[current=page]:underline-offset-8 dark:text-cyan-200 ${focus}`}>{tx("Saved help")} ({saved.ids.length})</button>
    </nav>
    {!saved.available && <p role="status" className="text-sm text-amber-800 dark:text-amber-200">{tx("Saving is unavailable in this browser. You can still open every resource.")}</p>}
    {pathView && <SupportPathways language={language} routeSectionId={routeSectionId} onNavigateSection={selectSection} translateText={tx} />}
    {savedView && <section aria-label={tx("Saved help")}>
      <h3 className="text-xl font-black text-slate-950 dark:text-white">{tx("Saved help")}</h3>
      <p className="my-3 max-w-prose text-sm text-slate-600 dark:text-slate-300">{tx(savedScope === "demo" ? "Demo saves stay separate from your saved resources." : "Saved in this browser only, not your account. Other people using this browser can see them. Clearing browser data removes them.")}</p>
      {!saved.ids.length && <p className="py-5 text-sm text-slate-600 dark:text-slate-300">{tx("No saved resources yet. Open a category and choose Save on this device.")}</p>}
      <ResourceCardGrid>{resourceSections.flatMap(section => section.resources).filter(item => saved.ids.includes(item.id)).map(resource => <ResourceCard key={resource.id} resource={resource} translateText={tx} saved onToggleSave={saved.toggle} savingAvailable={saved.available} />)}</ResourceCardGrid>
    </section>}
    {!savedView && !pathView && <ResourceSearch key={`${routeSectionId}:${initialResourceId}`} scopeNeed={activeSection?.id || ""} translateText={tx} renderResource={resource => <ResourceCard key={resource.id} resource={resource} translateText={tx} saved={saved.ids.includes(resource.id)} onToggleSave={saved.toggle} savingAvailable={saved.available} />}>
    <div className={activeSection ? "grid items-start gap-4 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-6" : ""}>
      <nav aria-label={tx("What help do you need?")} className={activeSection ? "xl:sticky xl:top-6" : ""}>
        {activeSection ? <>
          <label className="block text-xs font-bold text-slate-600 xl:hidden dark:text-slate-300">{tx("What help do you need?")}
            <select aria-label={tx("What help do you need?")} value={activeSection.id} onChange={event => selectSection(event.target.value)} className={`mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white ${focus}`}>
              <option value="">{tx("All resources")}</option>
              {resourceSections.map(section => <option key={section.id} value={section.id}>{tx(section.label)}</option>)}
            </select>
          </label>
          <div className="hidden space-y-1 xl:block">
            <button onClick={() => selectSection("")} className={`min-h-11 w-full rounded-xl px-3 text-left text-sm font-bold text-slate-600 dark:text-slate-300 ${focus}`}>{tx("All resources")}</button>
            {resourceSections.map(section => <button key={section.id} aria-current={activeSection.id === section.id ? "page" : undefined} onClick={() => selectSection(section.id)} className={`min-h-12 w-full rounded-xl px-3 text-left text-sm font-bold ${focus} ${activeSection.id === section.id ? "bg-cyan-50 text-cyan-900 dark:bg-cyan-300/10 dark:text-cyan-200" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{tx(section.label)}</button>)}
          </div>
        </> : <section aria-labelledby="resource-needs-heading">
          <h3 id="resource-needs-heading" className="mb-3 text-sm font-bold text-slate-700 dark:text-slate-200">{tx("What help do you need?")}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {resourceSections.map(section => <button key={section.id} onClick={() => selectSection(section.id)} className={`flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-800 ${focus}`}>
              <span><span className="block text-lg font-bold text-slate-950 dark:text-white">{tx(section.label)}</span><span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">{tx(section.title)}</span></span><ArrowRight className="h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
            </button>)}
          </div>
        </section>}
      </nav>
      {activeSection && <section aria-labelledby="resources-section-heading" className="min-w-0">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 id="resources-section-heading" className="text-xl font-black text-slate-950 dark:text-white">{tx(activeSection.label)}</h3>
        </div>
        {activeSection.id === "urgent-help" && <p className="mb-4 max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tx(activeSection.description)}</p>}
        <ResourceCardGrid>{ordered.map(resource => <ResourceCard key={resource.id} resource={resource} translateText={tx} saved={saved.ids.includes(resource.id)} onToggleSave={saved.toggle} savingAvailable={saved.available} />)}</ResourceCardGrid>
        {!items.length && <p role="status" className="rounded-xl bg-slate-100 p-4 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">{tx("No resources in this view. Choose All resources.")}</p>}
      </section>}
    </div>
    </ResourceSearch>}
    <p className="max-w-prose text-xs leading-relaxed text-slate-500 dark:text-slate-400">{tx("Partner Hub provides educational guidance, not diagnosis or a complete service directory. Confirm local contacts and eligibility with the responsible organization.")}</p>
  </div>;
}
