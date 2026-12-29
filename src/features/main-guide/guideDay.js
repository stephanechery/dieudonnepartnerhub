import { cardsForStage } from './publicReader.js';

// The wire order is independent of display order and language. Preserve the
// original five bits and focus indexes so a same-day v1 entry stays readable.
export const previousDayKey = 'dph:guide-day:v1';
export const stageDayKey = 'dph:guide-day:v2';
export const guideDayKey = 'dph:guide-day:v3';
export const dayKeys = [previousDayKey, stageDayKey, guideDayKey];
const stageCodes = [null, 'prenatal', 'labor', 'postpartum'];
const taskCodes = [
  'water', 'meal', 'laundry', 'baby', 'listen',
  'offerSnack', 'visitQuestions', 'chore', 'visitRide', 'checkIn',
  'touch', 'room', 'encourage', 'voice', 'helpNow',
  'prepareMeal', 'rest', 'housework', 'soothe', 'coping'
];
// Bump the version before changing the order of stages, cards or selectable actions.
const stages = ['prenatal', 'labor', 'postpartum', 'homeSetup'];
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
  return { until, focus: null, checklist: {}, stageOverride: null, remember: false };
}

// No open-ended strings, search text, drafts, language or browsing history.
// A closed browser may keep the expired key until the next guide visit.
export function readDay(choices, browser = globalThis.window, until = midnight()) {
  try {
    const current = browser.localStorage.getItem(guideDayKey);
    const staged = current ?? browser.localStorage.getItem(stageDayKey);
    const raw = staged ?? browser.localStorage.getItem(previousDayKey);
    if (raw == null) return null;
    const legacy = staged == null;
    // Upgrade only after a deliberate edit. Field six identifies a daily
    // suggestion, whose completion is always read from the existing mask.
    const match = current != null
      ? /^(\d{13}):(\d{1,7}):(\d{1,3}):([01]):([0-3]):(\d{1,2})$/.exec(raw)
      : legacy
        ? /^(\d{13}):(\d{1,2}):(\d{1,3}):([01])$/.exec(raw)
        : /^(\d{13}):(\d{1,7}):(\d{1,3}):([01]):([0-3])$/.exec(raw);
    if (match) {
      const [, expiry, mask, index, done, stage = 0, pin = 0] = match.map(Number);
      const entry = index ? choices[index - 1] : null;
      const validPin = !pin || (pin > 5 && pin <= taskCodes.length && !index && !done);
      if (expiry === until && validPin && mask < 2 ** (legacy ? 5 : taskCodes.length) && (index ? entry : !done)) {
        const checklist = {};
        taskCodes.forEach((id, bit) => {
          if (mask & (1 << bit)) checklist[id] = true;
        });
        const focus = pin ? { taskId: taskCodes[pin - 1] } : entry ? { ...entry, done: Boolean(done) } : null;
        return { until, checklist, focus, stageOverride: stageCodes[stage], remember: true };
      }
    }
    if (!clearDay(browser)) return undefined;
  } catch {
    // Distinguish restricted storage from an opt-out in another tab.
    return undefined;
  }
  return null;
}

function clearDay(browser) {
  let cleared = true;
  for (const key of dayKeys) {
    try {
      browser.localStorage.removeItem(key);
    } catch {
      // Still try to remove the other version if this one was blocked.
      cleared = false;
    }
  }
  return cleared;
}

export function writeDay(choices, day, browser = globalThis.window, until = midnight()) {
  try {
    if (!day.remember) return clearDay(browser);
    if (day.until !== until) return false;
    const { focus, checklist } = day;
    const pin = focus?.taskId == null ? 0 : taskCodes.indexOf(focus.taskId) + 1;
    if (focus?.taskId != null && (pin <= 5 || focus.action != null || focus.title != null || focus.done)) return false;
    const index = focus && !pin ? choices.findIndex(entry =>
      entry.title === focus.title && entry.action === focus.action) + 1 : 0;
    if (focus && !index && !pin) return false;
    const stage = stageCodes.indexOf(day.stageOverride);
    if (stage === -1) return false;
    const mask = taskCodes.reduce((value, id, bit) => checklist[id] ? value | (1 << bit) : value, 0);
    const prior = [previousDayKey, stageDayKey].filter(key => browser.localStorage.getItem(key) != null);
    browser.localStorage.setItem(guideDayKey, [until, mask, index, focus?.done ? 1 : 0, stage, pin].join(':'));
    for (const key of prior) browser.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
