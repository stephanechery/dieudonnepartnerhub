import React, { useLayoutEffect, useRef } from "react";
import { useReturningVisit } from "./DashboardVisits";
import { trainingText } from "../data/trainingCopy";
import "./partnerEntry.css";
import "./learningPath.css";

const stages = {
  prenatal: "conversation-starters",
  labor: "labor-support",
  postpartum: "after-birth",
};

export function StagePhoto({ id }) {
  if (!stages[id]) return null;
  return (
    <img className="lp-photo" src={"/assets/" + stages[id] + "-stage.webp"}
      width="480" height="320" decoding="async" alt="" />
  );
}

export function LearningPath({ darkMode, children }) {
  const root = useRef(null);
  const returning = useReturningVisit();
  useLayoutEffect(() => {
    // History visits restore their initiating control. Keep focus on the language picker when switching.
    if (!returning && !document.activeElement?.closest(".ph-language")) {
      root.current?.querySelector("h2")?.focus({ preventScroll: true });
    }
  }, [returning]);
  return (
    <main ref={root} className="ph-entry learning-path" data-no-translate="true"
      data-entry-theme={darkMode ? "dark" : "light"}>
      {children}
    </main>
  );
}

export function LessonCount({ language, title, done, total }) {
  const label = trainingText(language, "Lessons completed");
  const percent = total ? Math.round(100 * done / total) : 0;
  return (
    <div className="lp-progress">
      <div className="lp-count">
        <span>{label} <b>{done}/{total}</b></span>
        <strong>{percent}%</strong>
      </div>
      <div className="lp-track" role="progressbar" aria-label={title + ": " + label}
        aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
        aria-valuetext={done + "/" + total + " (" + percent + "%)"}>
        <span style={{ width: percent + "%" }} />
      </div>
    </div>
  );
}
