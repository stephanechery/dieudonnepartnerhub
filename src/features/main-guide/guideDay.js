import { cardsForStage } from './publicReader.js';

// Only save numeric choices from the public guide. Bump this version before
// changing the order of the stages, cards, tasks or selectable actions.
export const guideDayKey = 'dph:guide-day:v1';
const stages = ['prenatal', 'labor', 'postpartum', 'homeSetup'];
const tasks = ['water', 'meal', 'laundry', 'baby', 'listen'];
export const preparation = 'Keep phone chargers and documents ready';
const watchPoints = new Set([
  'Watch for sudden limb swelling', 'Identify severe headaches', 'Monitor for large clots',
  'Note any foul odors', 'Watch for red breast streaks', 'Watch for heavy bleeding or odor'
]);

export const canChooseAction = (item, action) =>
  !item.term && !item.isEmergency && !watchPoints.has(action);

// The generic preparation step doesn't identify which warning was viewed.
export function guideChoices(guide) {
  return [{ title: null, action: preparation }, ...stages.flatMap(stage =>
    cardsForStage(guide, stage).flatMap(({ card }) =>
      (card.checklist || []).filter(action => canChooseAction(card, action))
        .map(action => ({ title: card.title, action }))
    )
  )];
}

export function midnight(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
}

export function emptyDay(until = midnight()) {
  return { until, focus: null, checklist: {}, remember: false };
}

// No open-ended strings, search text, drafts, language or browsing history.
// A closed browser may keep the expired key until the next guide visit.
export function readDay(choices, browser = globalThis.window, until = midnight()) {
  try {
    const raw = browser.localStorage.getItem(guideDayKey);
    if (raw == null) return null;
    const match = /^(\d{13}):(\d{1,2}):(\d{1,3}):([01])$/.exec(raw);
    if (match) {
      const [, expiry, mask, index, done] = match.map(Number);
      const entry = index ? choices[index - 1] : null;
      if (expiry === until && mask < 2 ** tasks.length && (index ? entry : !done)) {
        const checklist = Object.fromEntries(tasks.map((id, bit) => [id, Boolean(mask & (1 << bit))]));
        const focus = entry ? { ...entry, done: Boolean(done) } : null;
        return { until, checklist, focus, remember: true };
      }
    }
    browser.localStorage.removeItem(guideDayKey);
  } catch {
    // Distinguish restricted storage from an opt-out in another tab.
    return undefined;
  }
  return null;
}

export function writeDay(choices, day, browser = globalThis.window, until = midnight()) {
  try {
    if (!day.remember) {
      browser.localStorage.removeItem(guideDayKey);
      return true;
    }
    if (day.until !== until) return false;
    const { focus, checklist } = day;
    const index = focus ? choices.findIndex(entry =>
      entry.title === focus.title && entry.action === focus.action) + 1 : 0;
    if (focus && !index) return false;
    const mask = tasks.reduce((value, id, bit) => checklist[id] ? value | (1 << bit) : value, 0);
    browser.localStorage.setItem(guideDayKey, [until, mask, index, focus?.done ? 1 : 0].join(':'));
    return true;
  } catch {
    return false;
  }
}
