import { cardsForStage } from './publicReader.js';

// The wire order is independent of display order and language. Preserve the
// original five bits and focus indexes so a same-day v1 entry stays readable.
export const previousDayKey = 'dph:guide-day:v1';
export const guideDayKey = 'dph:guide-day:v2';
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
    const stored = browser.localStorage.getItem(guideDayKey);
    const legacy = stored == null;
    const raw = legacy ? browser.localStorage.getItem(previousDayKey) : stored;
    if (raw == null) return null;
    const match = legacy
      ? /^(\d{13}):(\d{1,2}):(\d{1,3}):([01])$/.exec(raw)
      : /^(\d{13}):(\d{1,7}):(\d{1,3}):([01]):([0-3])$/.exec(raw);
    if (match) {
      const [, expiry, mask, index, done, stage = 0] = match.map(Number);
      const entry = index ? choices[index - 1] : null;
      if (expiry === until && mask < 2 ** (legacy ? 5 : taskCodes.length) && (index ? entry : !done)) {
        const checklist = {};
        taskCodes.forEach((id, bit) => {
          if (mask & (1 << bit)) checklist[id] = true;
        });
        const focus = entry ? { ...entry, done: Boolean(done) } : null;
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
  for (const key of [previousDayKey, guideDayKey]) {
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
    const index = focus ? choices.findIndex(entry =>
      entry.title === focus.title && entry.action === focus.action) + 1 : 0;
    if (focus && !index) return false;
    const stage = stageCodes.indexOf(day.stageOverride);
    if (stage === -1) return false;
    const mask = taskCodes.reduce((value, id, bit) => checklist[id] ? value | (1 << bit) : value, 0);
    const migrating = browser.localStorage.getItem(previousDayKey) != null;
    browser.localStorage.setItem(guideDayKey, [until, mask, index, focus?.done ? 1 : 0, stage].join(':'));
    if (migrating) browser.localStorage.removeItem(previousDayKey);
    return true;
  } catch {
    return false;
  }
}
