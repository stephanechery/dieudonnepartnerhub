// Only a learner's work in the actual next unlocked lesson counts as a start.
// A zero score is a real attempt; a completed previous lesson is not.
export function hasLessonWork(state, lessonId) {
  if (!state || !lessonId) return false;
  const score = state.quizScores?.[lessonId];
  return (typeof score === "number" && Number.isFinite(score)) ||
    Object.keys(state.quizResponses?.[lessonId] || {}).length > 0 ||
    Boolean(state.lessonMissions?.[lessonId]?.completedItems?.length) ||
    Object.entries(state.scenarioResponses || {}).some(([key, response]) =>
      (key === lessonId || key.startsWith(lessonId + ":")) &&
      typeof response === "string" && response.trim() !== "");
}

export function learningHeadline(metrics) {
  if (!metrics.nextLesson.lessonId) return "Training complete";
  if (metrics.nextLesson.started) return "Continue your lesson";
  return metrics.overallProgress > 0 ? "Start your next lesson" : "Start your first lesson";
}
