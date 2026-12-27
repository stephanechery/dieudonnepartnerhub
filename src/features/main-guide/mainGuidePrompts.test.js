import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { lessonQuestions } from './lessonQuestions.js';
import { lessonSupport, lessonTerms } from './lessonSupport.js';
import { lessonActionTranslations } from './lessonActionTranslations.js';

import {
  MAIN_GUIDE_CARD_PROMPTS,
  promptForGuideCard
} from './mainGuidePrompts.js';

const appSource = await readFile(new URL('../../App.jsx', import.meta.url), 'utf8');
const guideDataSource = appSource.slice(
  appSource.indexOf('const guideData = {'),
  appSource.indexOf('const mobileGuideCards')
);
const guideCardTitles = Array.from(
  guideDataSource.matchAll(/^ {14}title: '([^']+)'/gm),
  (match) => match[1]
);

test('every main guide learning card has a unique spoken prompt', () => {
  assert.deepEqual(
    Object.keys(MAIN_GUIDE_CARD_PROMPTS).sort(),
    guideCardTitles.sort()
  );
  assert.equal(
    new Set(Object.values(MAIN_GUIDE_CARD_PROMPTS)).size,
    guideCardTitles.length
  );
});

test('every lesson has a localized question, matched phrase and unmodified actions', () => {
  assert.deepEqual(Object.keys(lessonQuestions).sort(), guideCardTitles.slice().sort());
  for (const language of ['en', 'es', 'fr', 'ht']) {
    const questions = new Set();
    for (const title of guideCardTitles) {
      const checklist = ['A', 'B'];
      const plan = lessonSupport({ title, checklist }, language, s => s);
      const question = lessonQuestions[title][language];
      assert.match(question, /\?$/);
      assert.equal(plan.phrase, MAIN_GUIDE_CARD_PROMPTS[title]);
      assert.equal(plan.sections[1].text, question);
      assert.deepEqual(plan.sections[2].actions, checklist);
      questions.add(question);
    }
    assert.equal(questions.size, guideCardTitles.length);
  }
});

test('urgent plans lead with actions, with no changes to the existing call numbers', () => {
  const title = 'DVT & Pulmonary Embolism';
  const action = 'Watch for sudden gasping';
  const t = key => lessonActionTranslations.ht[key] || key;
  const { sections } = lessonSupport({ title, checklist: [action], isEmergency: true }, 'ht', t);
  assert.match(sections[0].actions[0], /souf/);
  assert.match(lessonActionTranslations.fr['Check if soaking 1 pad per hour'], /serviette hygiénique/);
  assert.match(t('Watch for golf-ball sized clots'), /boul san/);
  assert.match(t('Check for severe headache'), /gwo maltèt/);
  for (const map of Object.values(lessonActionTranslations)) {
    for (const [source, translated] of Object.entries(map)) {
      assert.deepEqual(translated.match(/\d+/g), source.match(/\d+/g));
    }
  }
  assert.match(lessonTerms(title)[0].redFlag, /emergency/);
});

test('feeding and home preparation use the same practical actions in all four languages', async () => {
  const pack = JSON.parse(await readFile(new URL('../language/main-guide-translations.json', import.meta.url), 'utf8'));
  const actions = [
    {
      title: 'Lactation Physiology',
      en: 'Keep water within her reach while she breastfeeds',
      es: 'Deja agua a su alcance mientras amamanta al bebé',
      fr: 'Gardez de l’eau à sa portée pendant les tétées',
      ht: 'Kite dlo toupre l pandan l ap bay tibebe a tete'
    },
    {
      title: 'Prenatal Home Prep',
      en: 'Plan the trip home from the hospital after birth',
      es: 'Planifica el regreso a casa desde el hospital después del parto',
      fr: 'Prévoyez le trajet de l’hôpital à la maison après l’accouchement',
      ht: 'Planifye kijan n ap soti lopital pou n tounen lakay apre akouchman an'
    }
  ];
  for (const { title, en, es, fr, ht } of actions) {
    const card = guideDataSource.split(`title: '${title}'`)[1].split('scenario:')[0];
    assert.ok(card.split('checklist:')[1].includes(`'${en}'`));
    assert.ok(appSource.includes(`'${en}': '${es}'`));
    assert.equal(pack.fr[en], fr);
    assert.equal(pack.ht[en], ht);
    for (const map of Object.values(lessonActionTranslations)) {
      assert.ok(!Object.hasOwn(map, en), 'Do not shadow the checklist translations in Support Tools');
    }
  }
});

test('card prompts are concise, complete, and do not use the old stage default', () => {
  Object.values(MAIN_GUIDE_CARD_PROMPTS).forEach((prompt) => {
    assert.ok(prompt.length <= 120, prompt);
    assert.match(prompt, /[.?!]$/);
    assert.notEqual(prompt, 'What would make the next hour easier?');
  });
});

test('prompt lookup follows the card before the stage fallback', () => {
  assert.equal(
    promptForGuideCard({ title: 'Informed Consent Advocacy' }, 'Prenatal Support'),
    'Can you explain the benefits, risks, alternatives, and what happens if we wait?'
  );
  assert.equal(
    promptForGuideCard({ title: 'Unknown card' }, 'Labor & Delivery'),
    'I am right here. Breathe with me, one wave at a time.'
  );
});
