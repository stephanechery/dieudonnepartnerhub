import React from "react";
import { ArrowRight, BookOpen, ChevronRight, CircleCheck, GraduationCap } from "lucide-react";
import ModuleCard from "../components/ModuleCard";
import { LearningPath, LessonCount } from "../components/LearningPath";
import { guideHref, trainingChapters } from "../data/partnerConnections";
import { selectTodaySupportPlan } from "../data/todaySupport";
import { trainingText } from "../data/trainingCopy";
import { learningHeadline } from "../utils/lessonContinuity";

export default function TrainingPage({
  metrics,
  language = "en",
  onOpenModule,
  onOpenLesson,
  darkMode = false,
  translateText: tx = (value) => value,
}) {
  const t = (key) => trainingText(language, key);
  const { nextLesson: next, modules, recentlyCompleted } = metrics;
  const topic = next.lessonId && trainingChapters[next.moduleId];
  const companion = topic && selectTodaySupportPlan(topic).resource;
  const title = next.lessonId ? tx(next.lessonTitle) : t("Training complete");
  const action = t(next.started ? "Resume" : "Start");
  const done = modules.reduce((sum, item) => sum + item.completedLessons, 0);
  const total = modules.reduce((sum, item) => sum + item.totalLessons, 0);

  return (
    <LearningPath darkMode={darkMode}>
      <section className="lp-hero" aria-labelledby="training-next">
        <div className="lp-start">
          <div>
            <p className="lp-kicker">
              <GraduationCap size={20} aria-hidden="true" />
              {next.lessonId ? t(learningHeadline(metrics)) : tx("Training")}
            </p>
            <h2 id="training-next" tabIndex={-1}>{title}</h2>
          </div>
          {next.lessonId && (
            <button type="button" className="ph-primary" data-return-id="training-next"
              aria-label={action + ": " + title} onClick={() => onOpenLesson(next.moduleId, next.lessonId)}>
              {action} <ArrowRight size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <LessonCount title={tx("Training")} language={language} done={done} total={total} />
        {companion && (
          <a className="lp-guide" href={guideHref(companion.guideId, companion.sectionId)}>
            <BookOpen size={18} aria-hidden="true" />
            <span>{t("Practice with a guide")}: {tx(companion.label)}</span>
            <ChevronRight size={17} aria-hidden="true" />
          </a>
        )}
      </section>

      <section aria-labelledby="training-modules">
        <h3 id="training-modules">{t("Your modules")}</h3>
        <ol className="lp-modules" role="list">
          {modules.map((module, index) => (
            <ModuleCard key={module.id} module={module} number={index + 1}
              previous={modules[index - 1]} current={Boolean(next.lessonId) && module.id === next.moduleId}
              onOpen={() => onOpenModule(module.id)} language={language} translateText={tx} />
          ))}
        </ol>
      </section>

      <section className="lp-history" aria-labelledby="training-history">
        <h3 id="training-history">{t("Recently completed")}</h3>
        {recentlyCompleted.length ? (
          <ul role="list">
            {recentlyCompleted.slice(0, 6).map((item) => (
              <li key={item.moduleId + "-" + item.lessonId + "-" + item.completedAt}>
                <CircleCheck size={20} aria-hidden="true" />
                <div>
                  <h4>{tx(item.lessonTitle)}</h4>
                  <p>{tx(item.moduleTitle)}</p>
                </div>
                <button type="button" className="lp-link" aria-label={t("Review") + ": " + tx(item.lessonTitle)}
                  data-return-id={"recent-" + item.lessonId} onClick={() => onOpenLesson(item.moduleId, item.lessonId)}>
                  {t("Review")} <ChevronRight size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : <p>{t("Your completed lessons will appear here.")}</p>}
      </section>
    </LearningPath>
  );
}
