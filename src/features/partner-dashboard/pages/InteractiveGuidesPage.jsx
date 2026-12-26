import React, { Suspense, lazy, useCallback, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpenCheck, Library } from "lucide-react";
import {
  getPartnerInteractiveGuide,
  partnerInteractiveGuides,
} from "../data/interactiveGuides";
import useDeviceGuideProgress from "../hooks/useDeviceGuideProgress";
import GuideShell from "../components/GuideShell";
import GuideConnections from "../components/GuideConnections";
import { guideBookmarks } from "../utils/guideProgress";

const guideComponents = {
  "partner-trimester-guide": lazy(() =>
    import("../interactive-guides/PartnerTrimesterGuide")
  ),
  "partner-labor-guide": lazy(() =>
    import("../interactive-guides/PartnerLaborGuide")
  ),
  "partner-postpartum-guide": lazy(() =>
    import("../interactive-guides/PartnerPostpartumGuide")
  ),
  "partner-communication-guide": lazy(() =>
    import("../interactive-guides/PartnerCommunicationGuide")
  ),
  "partner-mentalhealth-guide": lazy(() =>
    import("../interactive-guides/PartnerMentalHealthGuide")
  ),
  "partner-anatomy-guide": lazy(() =>
    import("../interactive-guides/PartnerAnatomyGuide")
  ),
  "partner-complications-guide": lazy(() =>
    import("../interactive-guides/PartnerComplicationsGuide")
  ),
  "partner-feeding-guide": lazy(() =>
    import("../interactive-guides/PartnerFeedingGuide")
  ),
  "partner-finance-guide": lazy(() =>
    import("../interactive-guides/PartnerFinanceGuide")
  ),
  "partner-village-guide": lazy(() =>
    import("../interactive-guides/PartnerVillageGuide")
  ),
};

const darkAccentClasses = {
  amber: {
    badge: "text-amber-300 border-amber-400/30 bg-amber-400/10",
    icon: "bg-amber-400/15 text-amber-300 border-amber-300/25",
    button: "from-amber-700 to-orange-700 hover:from-amber-800 hover:to-orange-800",
  },
  cyan: {
    badge: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
    icon: "bg-cyan-400/15 text-cyan-300 border-cyan-300/25",
    button: "from-cyan-700 to-blue-700 hover:from-cyan-800 hover:to-blue-800",
  },
  emerald: {
    badge: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
    icon: "bg-emerald-400/15 text-emerald-300 border-emerald-300/25",
    button:
      "from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800",
  },
  rose: {
    badge: "text-rose-300 border-rose-400/30 bg-rose-400/10",
    icon: "bg-rose-400/15 text-rose-300 border-rose-300/25",
    button: "from-rose-700 to-pink-700 hover:from-rose-800 hover:to-pink-800",
  },
  violet: {
    badge: "text-violet-300 border-violet-400/30 bg-violet-400/10",
    icon: "bg-violet-400/15 text-violet-300 border-violet-300/25",
    button:
      "from-violet-700 to-fuchsia-700 hover:from-violet-800 hover:to-fuchsia-800",
  },
};

const lightAccentClasses = {
  amber: {
    badge: "text-amber-800 border-amber-200 bg-amber-50",
    icon: "bg-amber-50 text-amber-700 border-amber-200",
    button: "from-amber-700 to-orange-700 hover:from-amber-800 hover:to-orange-800",
  },
  cyan: {
    badge: "text-cyan-800 border-cyan-200 bg-cyan-50",
    icon: "bg-cyan-50 text-cyan-700 border-cyan-200",
    button: "from-cyan-700 to-blue-700 hover:from-cyan-800 hover:to-blue-800",
  },
  emerald: {
    badge: "text-emerald-800 border-emerald-200 bg-emerald-50",
    icon: "bg-emerald-50 text-emerald-700 border-emerald-200",
    button: "from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800",
  },
  rose: {
    badge: "text-rose-800 border-rose-200 bg-rose-50",
    icon: "bg-rose-50 text-rose-700 border-rose-200",
    button: "from-rose-700 to-pink-700 hover:from-rose-800 hover:to-pink-800",
  },
  violet: {
    badge: "text-violet-800 border-violet-200 bg-violet-50",
    icon: "bg-violet-50 text-violet-700 border-violet-200",
    button: "from-violet-700 to-fuchsia-700 hover:from-violet-800 hover:to-fuchsia-800",
  },
};

function GuideExperience({
  guide,
  GuideComponent,
  routeSectionId,
  onNavigateSection,
  onBack,
  darkMode,
  onToggleTheme,
  language,
  onLanguageChange,
  translateText,
  progressScope,
}) {
  // This reader is keyed by guide and scope. Do not replace its localized labels
  // with English route slugs after a cached chapter mounts.
  const [sectionLabels, setSectionLabels] = useState(() =>
    guide.sectionIds.map((_, index) => translateText("Section") + " " + (index + 1))
  );
  const navigateSection = useCallback(
    (sectionId, options = {}) => onNavigateSection(guide.id, sectionId, options),
    [guide.id, onNavigateSection]
  );
  const progress = useDeviceGuideProgress({
    guideId: guide.id,
    sectionIds: guide.sectionIds,
    routeSectionId,
    scope: progressScope,
    onNavigateSection: navigateSection,
  });

  return (
    <Suspense
      fallback={
        <div className={`flex min-h-[420px] items-center justify-center rounded-[1.5rem] border text-sm font-bold ${darkMode ? "border-slate-700 bg-slate-800 text-slate-300" : "border-slate-200 bg-white text-slate-600"}`}>
          {translateText("Loading interactive guide...")}
        </div>
      }
    >
      <GuideShell
        guide={guide}
        activeSection={progress.activeSection}
        sectionIds={guide.sectionIds}
        sectionLabels={sectionLabels}
        completedSections={progress.completedSections}
        canSave={progress.canSave}
        completionPercent={progress.completionPercent}
        onSelectSection={progress.selectSection}
        onToggleComplete={progress.toggleActiveSectionComplete}
        onReturnToGuides={onBack}
        darkMode={darkMode}
        language={language}
        onLanguageChange={onLanguageChange}
        translateText={translateText}
      >
        <GuideConnections
          guideId={guide.id}
          sectionId={progress.activeSectionId}
          language={language}
          translateText={translateText}
        >
        <GuideComponent
          activeSection={progress.activeSection}
          embedded
          onSectionLabelsChange={setSectionLabels}
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
          language={language}
          onLanguageChange={onLanguageChange}
        />
        </GuideConnections>
      </GuideShell>
    </Suspense>
  );
}

function GuideCard({ guide, bookmark, onOpen, darkMode, translateText }) {
  const tx = translateText;
  const Icon = guide.Icon;
  const accents = darkMode ? darkAccentClasses : lightAccentClasses;
  const accent = accents[guide.accent] || accents.cyan;

  return (
    <article className={`group flex h-full flex-col rounded-[1.5rem] border p-4 motion-safe:transition motion-safe:hover:-translate-y-0.5 ${
      darkMode
        ? "border-slate-800 bg-slate-900/80 shadow-xl shadow-black/10 hover:border-slate-700 hover:bg-slate-900"
        : "border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:bg-slate-50"
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className={`rounded-2xl border p-3 ${accent.icon}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] ${accent.badge}`}
        >
          {tx(guide.phase)}
        </span>
      </div>
      <h3 className={`mt-5 text-xl font-black leading-tight ${darkMode ? "text-slate-50" : "text-slate-950"}`}>
        {tx(guide.title)}
      </h3>
      <p className={`mt-2 flex-1 text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
        {tx(guide.summary)}
      </p>
      {bookmark && (
        <p className="mt-3 text-sm font-semibold text-cyan-800 dark:text-cyan-200">
          {tx("Section")} {bookmark.position}/{guide.sectionIds.length}
          {" · "}{tx("Completed")}: {bookmark.completed}/{guide.sectionIds.length}
        </p>
      )}
      <button
        type="button"
        data-return-id={`guide-card-${guide.id}`}
        onClick={() => onOpen(guide.id)}
        aria-label={`${tx(bookmark ? "Resume" : "Open Guide")}: ${tx(guide.title)}`}
        className={`mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r px-4 py-2 text-sm font-black text-white shadow-lg shadow-black/20 transition ${accent.button}`}
      >
        {tx(bookmark ? "Resume" : "Open Guide")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}

export default function InteractiveGuidesPage({
  guideId,
  sectionId,
  onBack,
  onBackToDashboard,
  onOpenGuide,
  onNavigateSection = () => {},
  darkMode = false,
  onToggleTheme,
  language = "en",
  onLanguageChange = () => {},
  translateText = (value) => value,
  progressScope = "learner",
}) {
  const tx = translateText;
  const selectedGuide = useMemo(() => getPartnerInteractiveGuide(guideId), [guideId]);
  const SelectedGuideComponent = selectedGuide
    ? guideComponents[selectedGuide.id]
    : null;

  if (guideId && !selectedGuide) {
    return (
      <section
        className={`rounded-[1.8rem] border p-5 ${
          darkMode
            ? "border-rose-900/50 bg-rose-950/30 text-rose-200"
            : "border-rose-200 bg-rose-50 text-rose-700"
        }`}
      >
        <p className="font-black">{tx("Guide not found.")}</p>
        <button
          type="button"
          className={`mt-4 rounded-xl px-4 py-2 text-sm font-black text-white ${darkMode ? "bg-slate-700 hover:bg-slate-600" : "bg-slate-900 hover:bg-slate-800"}`}
          onClick={onBack}
        >
          {tx("Back to Guide Library")}
        </button>
      </section>
    );
  }

  if (selectedGuide && SelectedGuideComponent) {
    return (
      <GuideExperience
        key={progressScope + ":" + selectedGuide.id}
        guide={selectedGuide}
        GuideComponent={SelectedGuideComponent}
        routeSectionId={sectionId}
        onNavigateSection={onNavigateSection}
        onBack={onBack}
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        language={language}
        onLanguageChange={onLanguageChange}
        translateText={translateText}
        progressScope={progressScope}
      />
    );
  }

  const bookmarks = guideBookmarks(progressScope, partnerInteractiveGuides);
  return (
    <div className="space-y-5 pb-20 sm:pb-0">
      <section className={`overflow-hidden rounded-[1.75rem] border p-4 shadow-sm sm:p-5 ${darkMode ? "border-slate-700 bg-gradient-to-br from-slate-800 via-slate-800 to-cyan-900/35" : "border-slate-200 bg-gradient-to-br from-white via-cyan-50/55 to-indigo-50/55"}`}>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <div className="max-w-3xl">
            <p className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>
              <Library className="h-4 w-4" /> {tx("Interactive Guide Library")}
            </p>
            <h2 className={`mt-2 text-2xl font-black tracking-tight sm:text-3xl ${darkMode ? "text-white" : "text-slate-950"}`}>
              {tx("Practice core support skills with focused visual guides.")}
            </h2>
            <p className={`mt-1.5 max-w-3xl text-sm leading-relaxed sm:text-base ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              {tx(
                "Use these companion guides alongside the course lessons for deeper practice in pregnancy, labor, postpartum recovery, communication, and mental health support."
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className={`flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-black transition ${darkMode ? "border-slate-700 bg-slate-900/80 text-slate-100 hover:border-cyan-400/60 hover:bg-slate-800" : "border-slate-300 bg-white text-slate-700 hover:border-cyan-400 hover:bg-slate-100"}`}
          >
            <ArrowLeft className="h-4 w-4" /> {tx("Back to Dashboard")}
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {partnerInteractiveGuides.map((guide) => (
          <GuideCard
            key={guide.id}
            bookmark={bookmarks.find(item => item.guide.id === guide.id)}
            guide={guide}
            onOpen={onOpenGuide}
            darkMode={darkMode}
            translateText={tx}
          />
        ))}
      </section>

      <section
        className={`rounded-[1.5rem] border p-5 ${
          darkMode
            ? "border-slate-800 bg-slate-900 text-slate-300"
            : "border-slate-200 bg-white text-slate-700"
        }`}
      >
        <p className="flex items-center gap-2 text-sm font-black">
          <BookOpenCheck className="h-4 w-4 text-cyan-400" />
          {tx("How to use these guides")}
        </p>
        <p className={`mt-2 text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          {tx(
            "Open one guide before or after a related lesson. The guides are for practice and orientation, while lesson completion and quiz progress stay inside the course modules."
          )}
        </p>
      </section>
    </div>
  );
}
