import { supportStages } from './publicGuide.js';

// Match original titles, never the translated text displayed in the reader.
export const promptTargets = {
  prenatal: [
    ['prenatal', 'Informed Consent Advocacy'],
    ['prenatal', 'Informed Consent Advocacy', 'Request time for private talk'],
    ['prenatal', 'Home Recovery Prep'],
  ],
  labor: [
    ['labor', 'Coaching Prompts'],
    ['labor', 'Oxytocin: The Labor Engine'],
    ['labor', 'The B.R.A.I.N. Method'],
  ],
  postpartum: [
    ['postpartum', 'Recovery Home Base'],
    ['homeSetup', 'Visitor Boundaries'],
    ['homeSetup', 'Shared Living Space Setup'],
  ],
};

export function cardsForStage(guide, stage) {
  return (guide[stage]?.subsections || []).flatMap((sub, section) =>
    (sub.cards || []).map((card, index) => ({
      card, icon: sub.icon, color: sub.color, heading: sub.heading,
      id: `${stage}-${section}-${index}`,
    }))
  );
}

export function promptPosition(guide, stage, index) {
  if (!supportStages.includes(stage)) return null;
  const target = promptTargets[stage][index];
  if (!target) return null;
  const [destination, title, featuredAction] = target;
  const cards = cardsForStage(guide, destination);
  const step = cards.findIndex(({ card }) => card.title === title);
  if (step < 0) return null;
  const position = { stage: destination, step };
  // A single visit card covers both questions and privacy. Only feature
  // existing checklist copy, leaving its full list and safety panel intact.
  if (featuredAction && cards[step].card.checklist?.includes(featuredAction)) {
    position.featuredAction = featuredAction;
  }
  return position;
}

// Only an explicit click follows a suggestion. Urgent final lessons instead
// keep the reader on the same card and open its existing actions in place.
export function nextReading(guide, stage, bookmark) {
  if (stage === 'keyterms' && bookmark) return { label: 'Return to saved card', position: bookmark };
  const targets = {
    prenatal: ['Prepare your home', 'homeSetup', 'Prenatal Home Prep'],
    labor: ['Plan for recovery', 'postpartum', 'Recovery Home Base'],
    keyterms: ['Start prenatal support', 'prenatal', 'Center of Gravity']
  };
  if (!Object.hasOwn(targets, stage)) return null;
  const [label, destination, title] = targets[stage];
  const step = cardsForStage(guide, destination).findIndex(({ card }) => card.title === title);
  return step < 0 ? null : { label, position: { stage: destination, step } };
}

// A single device bookmark, not an account, completion record or browsing history.
// Bump the version if the public stage or card order changes.
export const readerKey = 'dph:public-reader:v1';
const readerStages = ['prenatal', 'labor', 'postpartum', 'homeSetup'];

export function readPosition(guide, browser = globalThis.window) {
  try {
    const value = browser?.localStorage.getItem(readerKey);
    if (!value || !/^\d:(0|[1-9]\d?)$/.test(value)) return null;
    const [section, step] = value.split(':').map(Number);
    const stage = readerStages[section];
    if (stage && cardsForStage(guide, stage)[step]) return { stage, step };
  } catch {
    // Storage may be unavailable in a private or restricted browser.
  }
  return null;
}

export function savePosition(position, browser = globalThis.window) {
  try {
    if (!position) {
      browser.localStorage.removeItem(readerKey);
    } else {
      const section = readerStages.indexOf(position.stage);
      if (section < 0 || !Number.isInteger(position.step) || position.step < 0 || position.step > 99) return false;
      browser.localStorage.setItem(readerKey, `${section}:${position.step}`);
    }
    return true;
  } catch {
    return false;
  }
}
