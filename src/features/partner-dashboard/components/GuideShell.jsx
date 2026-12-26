import React, { useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe2,
} from "lucide-react";

const languageOptions = [
  { code: "en", label: "EN · English" },
  { code: "es", label: "ES · Español" },
  { code: "fr", label: "FR · Français" },
  { code: "ht", label: "HT · Kreyòl" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200";

const positionLabels = {
  en: ["Reading position","Sections marked complete","Undo completion for this section","Not marked complete","Mark this section complete"],
  es: ["Posición de lectura","Secciones marcadas como completadas","Desmarcar esta sección","Sin marcar como completada","Marcar esta sección como completada"],
  fr: ["Position de lecture","Sections marquées comme terminées","Annuler la validation de cette section","Non marquée comme terminée","Marquer cette section comme terminée"],
  ht: ["Kote w ye nan lekti a","Seksyon ou make kòm fini","Retire mak fini sou seksyon sa a","Poko make kòm fini","Make seksyon sa a kòm fini"],
};

function GuideMap({
  unmarkedLabel,
  activeSection,
  completedSections,
  darkMode,
  sectionIds,
  sectionLabels,
  onSelectSection,
  translateText,
}) {
  const tx = translateText;

  return (
    <nav aria-label={tx("Guide Map")} className="space-y-2">
      {sectionLabels.map((label, index) => {
        const isCurrent = index === activeSection;
        const isComplete = completedSections.has(sectionIds[index]);
        return (
          <button
            key={sectionIds[index]}
            type="button"
            aria-current={isCurrent ? "step" : undefined}
            onClick={() => onSelectSection(index)}
            className={`flex min-h-12 w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-bold transition ${focusRing} ${
              isCurrent
                ? darkMode
                  ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100 ring-1 ring-cyan-400/20 focus-visible:ring-offset-slate-900"
                  : "border-cyan-300 bg-cyan-50 text-cyan-900 ring-1 ring-cyan-200 focus-visible:ring-offset-white"
                : darkMode
                  ? "border-transparent text-slate-300 hover:border-slate-700 hover:bg-slate-800 focus-visible:ring-offset-slate-900"
                  : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 focus-visible:ring-offset-white"
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-black ${
                isComplete
                  ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-800 dark:text-emerald-200"
                  : isCurrent
                    ? "border-cyan-400 bg-cyan-400 text-slate-950"
                    : darkMode
                      ? "border-slate-600 text-slate-400"
                      : "border-slate-300 text-slate-500"
              }`}
            >
              {isComplete ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
            </span>
            <span className="min-w-0 flex-1 leading-snug">{label}</span>
            <span className="sr-only">
              {isComplete ? tx("Completed") : isCurrent ? tx("Current section") : unmarkedLabel}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default function GuideShell({
  guide,
  activeSection,
  sectionIds,
  sectionLabels,
  completedSections,
  completionPercent,
  canSave = true,
  onSelectSection,
  onToggleComplete,
  onReturnToGuides,
  darkMode,
  language = "en",
  onLanguageChange = () => {},
  translateText = (value) => value,
  children,
}) {
  const tx = translateText;
  const [positionLabel, markedLabel, undoLabel, unmarkedLabel, markLabel] = positionLabels[language] || positionLabels.en;
  const position = activeSection + 1;
  const total = sectionIds.length;
  const positionText = `${tx("Section")} ${position} ${tx("of")} ${total}`;
  const markedText = `${markedLabel}: ${completedSections.size}/${total}`;
  const mobileMapRef = useRef(null);
  const chapterRef = useRef(null);
  const previous = useRef(activeSection);
  const isCurrentComplete = completedSections.has(sectionIds[activeSection]);

  function focusChapter() {
    chapterRef.current?.focus({ preventScroll: true });
    chapterRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  useEffect(() => {
    if (previous.current === activeSection) return;
    previous.current = activeSection;
    if (mobileMapRef.current) mobileMapRef.current.open = false;
    const frame = window.requestAnimationFrame(focusChapter);
    return () => window.cancelAnimationFrame(frame);
  }, [activeSection]);

  const selectFromMap = (index) => {
    onSelectSection(index);
    if (mobileMapRef.current) mobileMapRef.current.open = false;
    if (index === activeSection) focusChapter();
  };

  return (
    <section className="space-y-4 pb-4 [overflow-wrap:anywhere] lg:pb-8" lang={language}>
      <header
        className={`rounded-[1.5rem] border p-4 shadow-sm sm:p-5 ${
          darkMode
            ? "border-slate-700 bg-gradient-to-br from-slate-800 via-slate-800 to-cyan-900/20"
            : "border-slate-200 bg-gradient-to-br from-white via-white to-cyan-50/60"
        }`}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className={`text-xs font-black uppercase tracking-[0.18em] ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>
              {tx(guide.phase)}
            </p>
            <h2 className={`mt-1 text-2xl font-black tracking-tight sm:text-3xl ${darkMode ? "text-white" : "text-slate-950"}`}>
              {tx(guide.title)}
            </h2>
            <p className={`mt-1 max-w-3xl text-sm leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              {tx(guide.summary)}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
            <label className="relative" data-no-translate="true">
              <span className="sr-only">{tx("Select language")}</span>
              <Globe2 className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${darkMode ? "text-cyan-300" : "text-cyan-700"}`} aria-hidden="true" />
              <select
                aria-label={tx("Select language")}
                value={language}
                onChange={(event) => onLanguageChange(event.target.value)}
                className={`min-h-11 w-full appearance-none rounded-xl border py-2 pl-9 pr-8 text-base font-bold sm:text-sm ${focusRing} ${darkMode ? "border-slate-600 bg-slate-900 text-slate-100" : "border-slate-300 bg-white text-slate-800"}`}
              >
                {languageOptions.map((option) => (
                  <option key={option.code} value={option.code}>{option.label}</option>
                ))}
              </select>
              <ChevronDown className={`pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 ${darkMode ? "text-slate-400" : "text-slate-500"}`} aria-hidden="true" />
            </label>
          </div>
        </div>
        <div data-no-translate="true" className={`mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
          <span className="font-bold">{positionLabel}: {positionText}</span>
          <span data-guide-completion aria-live="polite">{markedText} ({completionPercent}%)</span>
        </div>
        <div
          className={`mt-2 h-2 overflow-hidden rounded-full ${darkMode ? "bg-slate-700" : "bg-slate-200"}`}
          role="progressbar"
          aria-label={positionLabel}
          aria-valuetext={positionText}
          aria-valuemin="0"
          aria-valuemax={total}
          aria-valuenow={position}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-700 to-teal-700 transition-[width] motion-reduce:transition-none dark:from-cyan-300 dark:to-teal-300"
            style={{ width: `${100 * position / total}%` }}
          />
        </div>
      </header>

      <details
        ref={mobileMapRef}
        className={`group rounded-2xl border lg:hidden ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}
      >
        <summary className={`flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 font-black ${focusRing} ${darkMode ? "text-slate-100 focus-visible:ring-offset-slate-900" : "text-slate-900 focus-visible:ring-offset-white"}`}>
          <BookOpen className="h-5 w-5 shrink-0 text-cyan-800 dark:text-cyan-200" aria-hidden="true" />
          <span className="min-w-0 flex-1 text-sm">
            {tx("Guide Map")} · {position}/{total}
            <span className="block font-medium">{sectionLabels[activeSection]}</span>
          </span>
          <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </summary>
        <div className={`border-t p-3 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
          <GuideMap
            unmarkedLabel={unmarkedLabel}
            activeSection={activeSection}
            completedSections={completedSections}
            darkMode={darkMode}
            sectionIds={sectionIds}
            sectionLabels={sectionLabels}
            onSelectSection={selectFromMap}
            translateText={translateText}
          />
        </div>
      </details>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
        <aside className={`sticky top-4 hidden max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.5rem] border p-3 lg:block ${darkMode ? "border-slate-700 bg-slate-800/95" : "border-slate-200 bg-white"}`}>
          <div className="mb-3 flex items-center justify-between gap-3 px-2 pt-1">
            <h3 className={`font-black ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{tx("Guide Map")}</h3>
            <span className={`text-xs font-bold ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{position}/{total}</span>
          </div>
          <GuideMap
            unmarkedLabel={unmarkedLabel}
            activeSection={activeSection}
            completedSections={completedSections}
            darkMode={darkMode}
            sectionIds={sectionIds}
            sectionLabels={sectionLabels}
            onSelectSection={selectFromMap}
            translateText={translateText}
          />
        </aside>
        <div ref={chapterRef} tabIndex={-1} role="region" aria-label={`${positionText}: ${sectionLabels[activeSection]}`}
          className={`min-w-0 scroll-mt-4 rounded-2xl ${focusRing}`}>{children}</div>
      </div>

      <div data-guide-actions="" className={`rounded-[1.35rem] border p-3 shadow-sm ${darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <button
            type="button"
            aria-pressed={isCurrentComplete}
            onClick={onToggleComplete}
            className={`col-span-2 inline-flex sm:col-span-1 min-h-11 items-center justify-center gap-1 rounded-xl border px-3 py-2 text-sm font-bold ${focusRing} ${
              isCurrentComplete
                ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-800 dark:text-emerald-200"
                : darkMode
                  ? "border-cyan-400/60 text-cyan-200 hover:bg-cyan-400/10 focus-visible:ring-offset-slate-900"
                  : "border-cyan-500 text-cyan-800 hover:bg-cyan-50 focus-visible:ring-offset-white"
            }`}
          >
            {isCurrentComplete ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
            <span>{isCurrentComplete ? undoLabel : markLabel}</span>
          </button>
          <button
            type="button"
            disabled={activeSection === 0}
            onClick={() => onSelectSection(activeSection - 1)}
            className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border px-2 py-2 text-sm font-black disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} ${darkMode ? "border-slate-700 text-slate-200 hover:bg-slate-800 focus-visible:ring-offset-slate-900" : "border-slate-300 text-slate-700 hover:bg-slate-50 focus-visible:ring-offset-white"}`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {tx("Previous")}
          </button>
          <button
            type="button"
            disabled={activeSection === sectionIds.length - 1}
            onClick={() => onSelectSection(activeSection + 1)}
            className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-cyan-800 to-teal-700 px-2 py-2 text-sm font-black text-white shadow-lg shadow-cyan-950/20 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} ${darkMode ? "focus-visible:ring-offset-slate-900" : "focus-visible:ring-offset-white"}`}
          >
            {tx("Next")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {!canSave && (
          <p role="status" className="mt-3 text-sm font-medium text-amber-900 dark:text-amber-200">
            {tx("This browser couldn’t save your progress. You can keep reading, but new changes may be lost when you leave.")}
          </p>
        )}
        <div className="mt-2 flex items-center justify-center gap-4">
          {canSave && <>
          <button type="button" onClick={onReturnToGuides} className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg text-sm font-black underline-offset-4 hover:underline ${focusRing} ${darkMode ? "text-slate-300 focus-visible:ring-offset-slate-900" : "text-slate-600 focus-visible:ring-offset-white"}`}>
            <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" /> {tx("Save and exit")}
          </button>
          <span className={darkMode ? "text-slate-600" : "text-slate-300"} aria-hidden="true">|</span>
          </>}
          <button type="button" onClick={onReturnToGuides} className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg text-sm font-black underline-offset-4 hover:underline ${focusRing} ${darkMode ? "text-slate-300 focus-visible:ring-offset-slate-900" : "text-slate-600 focus-visible:ring-offset-white"}`}>
            {tx("Return to Guides")}
          </button>
        </div>
      </div>
    </section>
  );
}
