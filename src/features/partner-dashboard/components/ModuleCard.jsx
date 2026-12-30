import React from "react";
import { ArrowRight, CircleCheck, Lock } from "lucide-react";
import { LessonCount, StagePhoto } from "./LearningPath";
import { prerequisite, trainingText } from "../data/trainingCopy";

export default function ModuleCard({ module, number, previous, current, onOpen, language, translateText }) {
  const t = (key) => trainingText(language, key);
  const title = translateText(module.title);
  const finished = module.completedLessons === module.totalLessons;
  const action = t(finished ? "Review module" : "Open module");
  return (
    <li className="lp-module" data-stage={module.id} aria-current={current ? "step" : undefined}>
      <StagePhoto id={module.id} />
      <div className="lp-body">
        <p className="lp-kicker">
          {t("Module")} {number}
          {finished && <span className="lp-complete"><CircleCheck size={16} aria-hidden="true" />{t("Complete")}</span>}
        </p>
        <h4>{title}</h4>
        <p className="lp-description">{translateText(module.subtitle)}</p>
        <div className="lp-module-end">
          {module.unlocked ? (
            <>
              <LessonCount language={language} title={title} done={module.completedLessons} total={module.totalLessons} />
              {module.hasQuizResults && <p className="lp-score">{t("Quiz average")}: {module.quizAverage}%</p>}
              <button type="button" className="ph-secondary" data-return-id={"training-" + module.id}
                aria-label={action + ": " + title} onClick={onOpen}>
                {action} <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          ) : (
            <p className="lp-lock">
              <Lock size={17} aria-hidden="true" />
              {prerequisite(language, translateText(previous.title))}
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
