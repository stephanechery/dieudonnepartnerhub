import React from "react";
import { ArrowLeft, ArrowRight, ChevronDown, CircleCheck, Lock } from "lucide-react";
import { getModuleState, isLessonComplete, isLessonUnlocked, getCompletedLessonCount } from "../utils/progress";
import { LearningPath, LessonCount, StagePhoto } from "../components/LearningPath";
import WarningSignsPanel from "../components/WarningSignsPanel";
import { trainingText } from "../data/trainingCopy";

export default function ModulePage({
  module, profile, nextLesson, onBack, onOpenLesson, language = "en",
  darkMode = false, translateText: tx = (value) => value,
}) {
  const t = (key) => trainingText(language, key);
  const state = getModuleState(profile, module.id);
  const done = getCompletedLessonCount(module, state);
  const title = tx(module.title);
  const firstPending = module.lessons.findIndex((lesson) => !isLessonComplete(state, lesson.id));
  const rows = module.lessons.map((lesson, index) => {
    const unlocked = isLessonUnlocked(module, state, lesson.id);
    const completed = isLessonComplete(state, lesson.id);
    const current = unlocked && nextLesson?.moduleId === module.id && nextLesson.lessonId === lesson.id;
    const score = state.quizScores?.[lesson.id];
    const answers = state.quizResponses?.[lesson.id];
    const hasAnswers = answers && Object.keys(answers).length > 0;
    const action = t(completed ? "Review" : current && nextLesson.started ? "Resume" : "Start");
    const name = tx(lesson.title);
    return (
      <li key={lesson.id} className="lp-lesson" aria-current={current ? "step" : undefined}>
        <div className="lp-lesson-copy">
          <p className="lp-kicker">
            {t("Lesson")} {index + 1}
            {current && <span>{t("Up next")}</span>}
            {completed && <span className="lp-complete"><CircleCheck size={16} aria-hidden="true" />{t("Complete")}</span>}
            {!unlocked && <span className="lp-locked"><Lock size={15} aria-hidden="true" />{t("Locked")}</span>}
          </p>
          <h4>{name}</h4>
          <p className="lp-description">{tx(lesson.summary)}</p>
          {(Number.isFinite(score) || hasAnswers) && (
            <p className="lp-result">
              {Number.isFinite(score) && <span>{t("Quiz")}: {score}%</span>}
              {hasAnswers && <span>{t("Responses saved")}</span>}
            </p>
          )}
          {!unlocked && index === firstPending + 1 && <p className="lp-requirement">{t("Finish the previous lesson to unlock this one.")}</p>}
        </div>
        {unlocked && (
          <button className={current ? "ph-primary" : "ph-secondary"} type="button"
            aria-label={action + ": " + name} data-return-id={"lesson-" + lesson.id}
            onClick={() => onOpenLesson(lesson.id)}>
            {action} <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
      </li>
    );
  });

  return (
    <LearningPath darkMode={darkMode}>
      <section className="lp-overview" data-stage={module.id}>
        <button type="button" className="lp-link lp-back" onClick={onBack} data-return-id="training-all">
          <ArrowLeft size={18} aria-hidden="true" /> {t("All modules")}
        </button>
        <div className="lp-summary">
          <StagePhoto id={module.id} />
          <div>
            <h2 tabIndex={-1}>{title}</h2>
            <p className="lp-description">{tx(module.objective)}</p>
            <LessonCount language={language} title={title} done={done} total={module.lessons.length} />
          </div>
        </div>
      </section>

      {module.warningSigns && (
        <WarningSignsPanel warningSigns={module.warningSigns} translateText={tx} />
      )}

      <section aria-labelledby="module-lesson-list">
        <h3 id="module-lesson-list">{t("Lessons")}</h3>
        {firstPending > 0 && (
          <details className="lp-reviewed">
            <summary data-return-id={"review-" + module.id}>
              <CircleCheck size={18} aria-hidden="true" />
              <span>{t("Review lessons")} ({firstPending})</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <ol className="lp-lessons" role="list">{rows.slice(0, firstPending)}</ol>
          </details>
        )}
        <ol className="lp-lessons" role="list" start={Math.max(firstPending, 0) + 1}>
          {rows.slice(Math.max(firstPending, 0))}
        </ol>
      </section>
    </LearningPath>
  );
}
