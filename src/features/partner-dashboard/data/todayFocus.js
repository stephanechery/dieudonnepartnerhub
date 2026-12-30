import { normalizeOnboarding } from "./onboarding.js";
import { getTodaySupportPlan, todaySupportContexts } from "./todaySupport.js";

const routines = todaySupportContexts.filter(({ id }) => id !== "urgent");
const stageOrder = {
  "planning-ahead": ["appointment", "mood", "prenatal"],
  pregnant: ["prenatal", "appointment", "labor-prep", "mood"],
  "recently-delivered": ["postpartum", "feeding", "home-setup", "mood"],
};

export function doneOnDay(support, plan, now) {
  return Boolean(plan && support?.recentCompletions?.some((item) =>
    item?.planId === plan.id && item.context === plan.context &&
    new Date(item.completedAt).toDateString() === now.toDateString()));
}

// Rank routine ideas only. The eight chooser cards always keep their familiar order.
export function getTodayFocus(profile = {}, now = new Date()) {
  const setup = normalizeOnboarding(profile.onboarding);
  const stage = stageOrder[setup.stage] || [];
  const byPriority = {
    "labor-prep": "labor-prep",
    communication: setup.stage === "recently-delivered" ? "mood" : "appointment",
    recovery: "postpartum", newborn: "feeding", "mental-health": "mood",
  };
  const personalized = setup.status === "completed" && Boolean(stage.length || setup.priorities.length);
  if (!personalized) return { topics: routines, focus: null };
  const preferences = setup.priorities.map((id) => byPriority[id]);
  const withFamily = ["family-member", "trusted-support"].includes(setup.supportRole);
  const support = profile.todaySupport;
  const previous = getTodaySupportPlan(support?.currentPlanId);
  const chosenToday = previous && !previous.urgent && previous.context === support.selectedContext
    && new Date(support.lastViewedAt).toDateString() === now.toDateString()
    && (!setup.updatedAt || Date.parse(support.lastViewedAt) >= Date.parse(setup.updatedAt));
  const order = new Set([
    ...(chosenToday ? [previous.context] : []), ...preferences, stage[0],
    ...(withFamily && setup.stage === "recently-delivered" ? ["home-setup"] : []),
    ...stage, ...routines.map(({ id }) => id),
  ]);
  const topics = Array.from(order, (id) => routines.find((topic) => topic.id === id)).filter(Boolean);
  return { topics, focus: topics[0] };
}

export function nextIdea(topics, plan, support, now) {
  if (!plan || plan.urgent || !doneOnDay(support, plan, now)) return null;
  return topics.find((topic) =>
    topic.id !== plan.context && topic.id !== "urgent" &&
    !support.recentCompletions.some((item) => item.context === topic.id &&
      new Date(item.completedAt).toDateString() === now.toDateString())) || null;
}
