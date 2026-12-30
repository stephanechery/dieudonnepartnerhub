import { actionKey, checklistSummary } from './dailyFocus.js';
import { cardsForStage } from './publicReader.js';

// The wire order is independent of display order and language. Preserve the
// original five bits and focus indexes so a same-day v1 entry stays readable.
export const previousDayKey = 'dph:guide-day:v1';
export const stageDayKey = 'dph:guide-day:v2';
export const focusDayKey = 'dph:guide-day:v3';
export const guideDayKey = 'dph:guide-day:v4';
export const dayKeys = [previousDayKey, stageDayKey, focusDayKey, guideDayKey];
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

// Resolve only the exact original card. Never infer a source from the words
// alone: different cards can share an action, and preparation is anonymous.
export function sourceLesson(guide, entry) {
  if (!entry?.title || !guide) return null;
  for (const stage of stages) {
    const source = cardsForStage(guide, stage).find(({ card }) =>
      card.title === entry.title && card.checklist?.includes(entry.action) &&
      canChooseAction(card, entry.action) && card.clinicalInfo
    );
    if (source) return source.card;
  }
  return null;
}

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
  return { until, actions: [], checklist: {}, stageOverride: null, remember: false };
}

// Only an explicitly remembered, unfinished selection can change the home link.
// Suggestions and earlier checks are not a plan.
export function hasSavedPlan(day, until = midnight()) {
  return Boolean(day?.remember && !day.problem && day.until === until &&
    checklistSummary([], day.checklist, day.actions).next);
}

function unpack(until, mask, stage, actions) {
  const checklist = {};
  taskCodes.forEach((id, bit) => {
    if (mask & (1 << bit)) checklist[id] = true;
  });
  return { until, checklist, actions, stageOverride: stageCodes[stage], remember: true };
}

// v1–v3 stored a single focus. Keep it first and starred without writing
// anything until the reader changes their checklist.
function readPrevious(choices, storage, until) {
  const current = storage.getItem(focusDayKey);
  const staged = current ?? storage.getItem(stageDayKey);
  const raw = staged ?? storage.getItem(previousDayKey);
  if (raw == null) return null;
  const legacy = staged == null;
  const match = current != null
    ? /^(\d{13}):(\d{1,7}):(\d{1,3}):([01]):([0-3]):(\d{1,2})$/.exec(raw)
    : legacy
      ? /^(\d{13}):(\d{1,2}):(\d{1,3}):([01])$/.exec(raw)
      : /^(\d{13}):(\d{1,7}):(\d{1,3}):([01]):([0-3])$/.exec(raw);
  if (!match) return false;
  const [, expiry, mask, index, done, stage = 0, pin = 0] = match.map(Number);
  const entry = index ? choices[index - 1] : null;
  const validPin = !pin || (pin > 5 && pin <= taskCodes.length && !index && !done);
  if (expiry !== until || !validPin || mask >= 2 ** (legacy ? 5 : taskCodes.length) || (index ? !entry : done)) return false;
  const focus = pin ? { taskId: taskCodes[pin - 1] } : entry ? { ...entry, done: Boolean(done) } : null;
  return unpack(until, mask, stage, focus ? [{ ...focus, priority: true }] : []);
}

// v4: expiry, suggestion mask, stage, first item starred, then pairs of
// (one-based ID, done). IDs after the suggestion range address guide choices.
// Daily suggestions have only one completion bit, always in the mask.
function decode(choices, raw, until) {
  const max = taskCodes.length + choices.length;
  if (raw.length > 26 + max * 6 || !/^\d{13}:\d{1,7}:[0-3]:[01](:[1-9]\d{0,2}:[01])*$/.test(raw)) return false;
  const [expiry, mask, stage, starred, ...pairs] = raw.split(':').map(Number);
  if (expiry !== until || mask >= 2 ** taskCodes.length || (starred && !pairs.length)) return false;
  const actions = [];
  const seen = new Set();
  for (let i = 0; i < pairs.length; i += 2) {
    const id = pairs[i], done = pairs[i + 1];
    if (id <= 5 || id > max || (id <= taskCodes.length && done)) return false;
    const entry = id <= taskCodes.length
      ? { taskId: taskCodes[id - 1] }
      : { ...choices[id - taskCodes.length - 1], done: Boolean(done) };
    const key = actionKey(entry);
    if (seen.has(key)) return false;
    seen.add(key);
    if (i === 0 && starred) entry.priority = true;
    actions.push(entry);
  }
  return unpack(until, mask, stage, actions);
}

// No open-ended strings, search text, drafts, language or browsing history.
// A closed browser may keep the expired key until the next guide visit.
export function readDay(choices, browser = globalThis.window, until = midnight()) {
  try {
    const raw = browser.localStorage.getItem(guideDayKey);
    const result = raw == null ? readPrevious(choices, browser.localStorage, until) : decode(choices, raw, until);
    if (result !== false) return result;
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
    const { actions, checklist } = day;
    const stage = stageCodes.indexOf(day.stageOverride);
    if (stage === -1 || !Array.isArray(actions) || actions.length > choices.length + taskCodes.length) return false;
    const mask = taskCodes.reduce((value, id, bit) => checklist[id] ? value | (1 << bit) : value, 0);
    const fields = [until, mask, stage, actions[0]?.priority ? 1 : 0];
    const seen = new Set();
    for (const entry of actions) {
      const key = actionKey(entry);
      if (seen.has(key) || (entry.priority && seen.size)) return false;
      seen.add(key);
      if (entry.taskId != null) {
        const id = taskCodes.indexOf(entry.taskId) + 1;
        if (id <= 5 || entry.action != null || entry.title != null || entry.done != null) return false;
        fields.push(id, 0);
      } else {
        const index = choices.findIndex(choice => choice.title === entry.title && choice.action === entry.action);
        if (index < 0 || typeof entry.done !== 'boolean') return false;
        fields.push(taskCodes.length + index + 1, entry.done ? 1 : 0);
      }
    }
    const prior = dayKeys.filter(key => key !== guideDayKey && browser.localStorage.getItem(key) != null);
    browser.localStorage.setItem(guideDayKey, fields.join(':'));
    for (const key of prior) browser.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
