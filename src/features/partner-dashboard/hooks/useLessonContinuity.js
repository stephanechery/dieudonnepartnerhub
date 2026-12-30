import { useEffect, useState } from "react";
import { hasLessonWork } from "../utils/lessonContinuity";

function tabMarker(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

// Same-tab reading without exercises: remember just the ordinal, never notes,
// answers or a URL. The marker only affects the label, not credit or access.
export default function useLessonContinuity({ authUser, profile, metrics, curriculum, subPath, checkOwner, sessionChanged }) {
  const next = metrics?.nextLesson;
  const key = authUser?.uid ? "dph.lesson:" + authUser.provider + ":" + authUser.uid : "";
  const ordinal = next?.lessonId ? curriculum.modules.flatMap((module) => module.lessons)
    .findIndex((lesson) => lesson.id === next.lessonId) : -1;
  const reading = ordinal >= 0 && subPath === "/module/" + next.moduleId + "/lesson/" + next.lessonId;
  const [visited, setVisited] = useState(null);

  useEffect(() => {
    if (!key) return;
    if (sessionChanged || !checkOwner()) {
      setVisited(null);
      try { sessionStorage.removeItem(key); } catch { /* Storage unavailable. */ }
      return;
    }
    if (reading) {
      setVisited({ key, ordinal });
      try { sessionStorage.setItem(key, String(ordinal)); } catch { /* In-memory only. */ }
    } else if (ordinal === -1 || tabMarker(key) !== String(ordinal)) {
      try { sessionStorage.removeItem(key); } catch { /* Storage unavailable. */ }
      setVisited((last) => last?.key === key && last.ordinal === ordinal ? last : null);
    } else {
      setVisited({ key, ordinal });
    }
  }, [checkOwner, key, ordinal, reading, sessionChanged]);

  function clearReading() {
    setVisited(null);
    try { sessionStorage.removeItem(key); } catch { /* Storage unavailable. */ }
  }

  const started = Boolean(next?.lessonId) && (
    (visited?.key === key && visited.ordinal === ordinal) ||
    hasLessonWork(profile?.modules?.[next.moduleId], next.lessonId)
  );
  return { started, clearReading };
}
