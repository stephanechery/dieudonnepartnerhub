import { keyTermSections, keyTermStructuredContent } from './glossary/en.js';
import { lessonQuestions } from './lessonQuestions.js';
import { promptForGuideCard } from './mainGuidePrompts.js';

// Only offer closely related glossary entries. Lookups use original titles,
// so accents, inflections and a mid-lesson language change can't break them.
const termLinks = {
  'Hormonal Mood Dynamics': ['Progesterone', 'Estrogen'],
  'Vital Tracking (BP & Glucose)': ['Preeclampsia', 'Gestational Diabetes'],
  'Pelvic Floor Health': ['Relaxin'],
  'Informed Consent Advocacy': ['Informed Consent'],
  'Dilation & Effacement': ['Dilation', 'Effacement'],
  'Oxytocin: The Labor Engine': ['Oxytocin'],
  'Fetal Station & Rotation': ['Fetal Station'],
  'The B.R.A.I.N. Method': ['Informed Consent'],
  'Lochia (Postpartum Discharge)': ['Lochia'],
  'Lactation Physiology': ['Prolactin', 'Oxytocin'],
  'Hormonal Reset (The Crash)': ['Postpartum Hormonal Shift', 'Baby Blues'],
  'The 1-Pad Rule (Hemorrhage)': ['Postpartum Hemorrhage'],
  'Postpartum Preeclampsia': ['Preeclampsia'],
  'DVT & Pulmonary Embolism': ['DVT / Pulmonary Embolism'],
  'Thoughts of Self-Harm': ['Postpartum Depression / Anxiety']
};

const terms = new Map(keyTermSections.flatMap(section =>
  section.terms.map(item => [item.term, item])
));

export function lessonTerms(title) {
  return Object.hasOwn(termLinks, title) ? termLinks[title].map(key => terms.get(key)).filter(Boolean) : [];
}

export function termDefinition(item) {
  return keyTermStructuredContent[item.term]?.definition || item.definition;
}

// Use the same words and checklist the partner sees in the reader.
// Never collect answers or infer personal circumstances from the page.
export function lessonSupport(item, language, t) {
  if (item.term) {
    const phrase = t('What does “{term}” mean for us?').replace('{term}', t(item.term));
    return {
      phrase,
      sections: [
        { kind: 'meaning', name: 'What it means', text: t(termDefinition(item)) },
        { kind: 'ask', name: 'Ask the care team', text: phrase },
        { kind: 'help', name: 'Ways to help', actions: item.partnerTips.map(t) }
      ]
    };
  }

  const visits = item.title === 'Visitor Boundaries';
  const phrase = t(promptForGuideCard(item));
  const ask = lessonQuestions[item.title]?.[language];
  const actions = { kind: 'help', name: visits ? 'How to protect her rest' : 'Ways to help', actions: item.checklist.map(t) };
  const words = [{ kind: 'say', name: visits ? 'What to say to family' : 'What to say', text: phrase }];
  if (ask) words.push({ kind: 'ask', name: visits ? 'How to set visiting expectations' : 'What to ask', text: ask });
  return { phrase, sections: item.isEmergency ? [actions, ...words] : [...words, actions] };
}
