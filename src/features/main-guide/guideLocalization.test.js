import test from 'node:test';
import assert from 'node:assert/strict';
import { generalWarning, keyTermSections, keyTermStructuredContent } from './glossary/en.js';
import { glossaryMap } from './glossary/index.js';
import { readerLabels } from './readerLabels.js';
import { supportPackTranslations } from './supportPackTranslations.js';
import { buildLaborCoachPack, buildPostpartumMealIdea, buildPrenatalSupportPack } from './supportPacks.js';

const terms = keyTermSections.flatMap(section => section.terms);
const numbers = text => new Set(text.match(/\d+/g) || []);
const glossaryCopy = term => [
  term.stage, term.definition, term.deepDive, term.redFlag || generalWarning,
  ...term.partnerTips, ...Object.values(keyTermStructuredContent[term.term])
];

test('English keeps its five specific alerts and the shared alert for the other 16 terms', () => {
  assert.deepEqual(glossaryMap('en'), {});
  assert.equal(terms.length, 21);
  assert.deepEqual(terms.filter(term => term.redFlag).map(term => term.term), [
    'Postpartum Hormonal Shift', 'Preeclampsia', 'Postpartum Hemorrhage',
    'DVT / Pulmonary Embolism', 'Postpartum Depression / Anxiety'
  ]);
  assert.equal(buildPrenatalSupportPack().split('\n')[0].startsWith('Prenatal focus: '), true);
  assert.match(buildLaborCoachPack(), /Affirmations:\n- /);
  assert.match(buildPostpartumMealIdea(), /Meal Option C: /);
});

for (const locale of ['es', 'fr', 'ht']) {
  test(locale + ': all glossary cards, partner tips and care-team alerts are localized', () => {
    const map = glossaryMap(locale);
    for (const section of keyTermSections) assert.ok(map[section.title]?.trim());
    const alerts = new Set();
    for (const term of terms) {
      // Clinical names such as Cortisol can legitimately be identical.
      assert.ok(map[term.term]?.trim(), term.term);
      for (const source of glossaryCopy(term)) {
        assert.ok(map[source]?.trim(), source);
        assert.notEqual(map[source], source);
        assert.deepEqual(numbers(map[source]), numbers(source), source);
      }
      alerts.add(map[term.redFlag || generalWarning]);
    }
    assert.equal(alerts.size, 6);
    const alertFor = title => map[terms.find(term => term.term === title).redFlag];
    const immediate = { es: /de inmediato/, fr: /immédiatement/, ht: /tousuit/ }[locale];
    assert.match(alertFor('Postpartum Hormonal Shift'), immediate);
    assert.match(alertFor('Postpartum Depression / Anxiety'), immediate);
    assert.match(alertFor('Postpartum Hemorrhage'), /una hora|une heure|inèdtan/);
  });

  test(locale + ': every support pack rotation, selected focus and share subject has local copy', () => {
    const labels = readerLabels[locale];
    const packs = supportPackTranslations[locale];
    const used = new Set();
    const t = source => {
      used.add(source);
      const value = labels[source] ?? packs[source];
      assert.ok(value?.trim(), source);
      assert.notEqual(value, source);
      return value;
    };
    for (let i = 0; i < 15; i += 1) {
      buildPrenatalSupportPack('', i, t);
      buildLaborCoachPack(i, t);
      for (const focus of [undefined, 'iron', 'hydration', 'low-effort']) {
        buildPostpartumMealIdea(i, focus, t);
      }
    }
    for (const source of Object.keys(packs)) assert.ok(used.has(source), source);
    const term = 'A & B $&';
    const custom = buildPrenatalSupportPack(term, 0, t);
    assert.equal(custom.split(term).length, 3);
    assert.ok(!custom.includes('{term}'));
    for (const title of ['Prenatal support pack', 'Labor coaching pack', 'Postpartum recovery meal idea', 'Partner tips']) {
      assert.match(t(title + ' from Dieudonne Partner Hub'), /Dieudonne Partner Hub/);
    }
  });
}
