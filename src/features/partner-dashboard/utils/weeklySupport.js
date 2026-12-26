import { selectTodaySupportPlan } from "../data/todaySupport.js";

export const weeklyTopics = [
  { id: "pregnancy", title: "Pregnancy", contexts: ["prenatal", "appointment", "mood", "home-setup"] },
  { id: "birth", title: "Preparing for birth", contexts: ["labor-prep", "home-setup", "appointment", "mood"] },
  { id: "postpartum", title: "After birth", contexts: ["postpartum", "feeding", "mood", "home-setup"] },
];

const topicFor = id => weeklyTopics.find(item => item.id === id);
const key = scope => `partner-hub:weekly-topic:v1:${scope === "demo" ? "demo" : "device"}`;

export function readTopic(scope, storage) {
  try {
    return topicFor((storage ?? window.localStorage).getItem(key(scope)))?.id || "";
  } catch {
    return "";
  }
}

export function saveTopic(scope, id, storage) {
  if (id !== "" && !topicFor(id)) return false;
  try {
    const device = storage ?? window.localStorage;
    if (id) device.setItem(key(scope), id);
    else device.removeItem(key(scope));
    return true;
  } catch {
    return false;
  }
}

// Use local calendar days to avoid daylight-saving jumps. No due dates or profiles.
export function weeklyAction(id, date = new Date()) {
  const topic = topicFor(id);
  if (!topic) return null;
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const week = Math.floor((day - Date.UTC(1970, 0, 5)) / 604800000);
  const index = ((week % topic.contexts.length) + topic.contexts.length) % topic.contexts.length;
  return selectTodaySupportPlan(topic.contexts[index]);
}
