import React from "react";
import { ArrowRight, ExternalLink, BookOpen, HeartHandshake } from "lucide-react";
import PartnerPlatformDiscovery from "../components/PartnerPlatformDiscovery";
import HubWalkthroughs from "../components/HubWalkthroughs";
import { entryText } from "../data/entryCopy";
import { learningHeadline } from "../utils/lessonContinuity";
import TodaySupportCard from "../components/TodaySupportCard";
import WeeklySupport from "../components/WeeklySupport";

const DOULA_MATCH_URL = "https://dieudonnematch.org";

export default function OverviewPage({
  metrics,
  profile,
  checkOwner,
  progressScope = "learner",
  curriculum,
  onOpenTraining = () => {},
  onOpenLesson,
  onEditPersonalization,
  onOpenGuide,
  onOpenVideoHub,
  onOpenMaternalData = () => {},
  onSelectTodayContext = () => Promise.resolve(),
  onMarkTodayDone = () => Promise.resolve(),
  onOpenTodayResource = () => {},
  darkMode = false,
  language = "en",
  translateText = (value) => value,
}) {
  const tx = (value) => translateText(value);
  const local = (value) => entryText(language, value);
  const nextLesson = metrics.nextLesson;

  return (
    <div className="ph-overview space-y-4 sm:space-y-5">
      <TodaySupportCard
        checkOwner={checkOwner}
        onEditPersonalization={onEditPersonalization}
        profile={profile}
        language={language}
        onSelectContext={onSelectTodayContext}
        onMarkDone={onMarkTodayDone}
        onOpenResource={onOpenTodayResource}
        darkMode={darkMode}
        translateText={translateText}
      >
        <section className="ph-entry ph-learning" data-entry-theme={darkMode ? "dark" : "light"} data-no-translate="true">
          <h2>{local(learningHeadline(metrics))}</h2>
          <div className="ph-lesson-row">
            <span className="ph-book"><BookOpen size={23} aria-hidden="true" /></span>
            {nextLesson.lessonId && (
              <>
                <div className="ph-lesson-details">
                  <h3>{tx(nextLesson.lessonTitle)}</h3>
                  {metrics.overallProgress > 0 && (
                    <p>{local("Your progress")}: {metrics.overallProgress}%</p>
                  )}
                </div>
                <button type="button" className="ph-primary" data-return-id="today-lesson"
                  onClick={() => onOpenLesson(nextLesson.moduleId, nextLesson.lessonId)}>
                  {local(nextLesson.started ? "Resume" : "Start")}<ArrowRight size={17} aria-hidden="true" />
                </button>
              </>
            )}
            <button type="button" className={nextLesson.lessonId ? "ph-text-action ph-view-training" : "ph-primary"}
              data-return-id="today-training" onClick={onOpenTraining}>
              {local(nextLesson.lessonId ? "View training" : "Review lessons")}
            </button>
          </div>
        </section>
        <WeeklySupport key={progressScope} scope={progressScope} translateText={tx} />
      </TodaySupportCard>

      <HubWalkthroughs tx={tx} />

      <PartnerPlatformDiscovery
        checkOwner={checkOwner}
        curriculum={curriculum}
        onOpenLesson={onOpenLesson}
        onOpenGuide={onOpenGuide}
        onOpenVideoHub={onOpenVideoHub}
        onOpenMaternalData={onOpenMaternalData}
        language={language}
        translateText={translateText}
      />

      <section
        className={`rounded-[1.4rem] border p-4 ${
          darkMode
            ? "border-cyan-400/20 bg-cyan-400/[0.06]"
            : "border-cyan-200 bg-cyan-50/70"
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="min-w-0 sm:flex-1 sm:basis-72">
            <p className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>
              <HeartHandshake className="h-4 w-4" aria-hidden="true" /> {tx("Care-Team Support")}
            </p>
            <h2 className={`mt-1 text-base font-black ${darkMode ? "text-white" : "text-slate-950"}`}>
              {tx("Match mom with a doula")}
            </h2>
            <p className={`mt-1 text-xs leading-relaxed sm:text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
              {tx("Connect with hands-on birth or recovery support when your family needs more help.")}
            </p>
          </div>
          <a
            href={DOULA_MATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-black transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
              darkMode
                ? "border-cyan-300/30 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/15"
                : "border-cyan-200 bg-white text-cyan-800 hover:bg-cyan-100"
            }`}
          >
            {tx("Match Mom with a Doula")} <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
