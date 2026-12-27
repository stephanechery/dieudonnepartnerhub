import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { cardsForStage, nextReading, promptPosition, readerKey, readPosition, savePosition } from './publicReader.js';
import { supportStages } from './publicGuide.js';

// Parse the existing editorial titles without importing browser-only React code.
const guideSource = readFileSync(new URL('../../App.jsx', import.meta.url), 'utf8').split('const guideData = {')[1];
const stages = [...supportStages, 'homeSetup'];
const guide = Object.fromEntries(stages.map(stage => {
  const body = guideSource.split(`    ${stage}: {`)[1].split(/^    \w+: \{/m)[0];
  return [stage, {
    subsections: body.split(/\bcards:\s*\[/).slice(1).map(section => ({
      cards: [...section.matchAll(/^\s+title:\s*'(.+)',/gm)].map(([, title]) => ({ title })),
    })),
  }];
}));

test('all nine starters lead to the intended live catalog entries, including both Home Setup links', () => {
  assert.deepEqual(stages.map(stage => cardsForStage(guide, stage).length), [7, 6, 9, 12]);
  const expected = {
    prenatal: [['prenatal', 4], ['prenatal', 4], ['prenatal', 6]],
    labor: [['labor', 3], ['labor', 1], ['labor', 4]],
    postpartum: [['postpartum', 4], ['homeSetup', 10], ['homeSetup', 9]],
  };
  for (const stage of supportStages) {
    expected[stage].forEach(([destination, step], index) => {
      assert.deepEqual(promptPosition(guide, stage, index), { stage: destination, step });
    });
    assert.equal(promptPosition(guide, stage, 3), null);
  }
  assert.equal(promptPosition({}, 'labor', 0), null);
  assert.equal(promptPosition(guide, '__proto__', 1), null);
});

test('the two visit prompts surface different actions from one unchanged checklist', () => {
  const checklist = ['Write questions before visits', 'Request time for private talk'];
  const source = { prenatal: { subsections: [{ cards: [{ title: 'Informed Consent Advocacy', checklist }] }] } };
  assert.equal(promptPosition(source, 'prenatal', 0).featuredAction, undefined);
  assert.equal(promptPosition(source, 'prenatal', 1).featuredAction, checklist[1]);
  assert.equal(checklist[0], 'Write questions before visits');
  assert.equal(promptPosition(guide, 'prenatal', 1).featuredAction, undefined);
});

test('each reading suggestion follows an existing card and leaves urgent endings in place', () => {
  const bookmark = Object.freeze({ stage: 'homeSetup', step: 10 });
  assert.deepEqual(nextReading(guide, 'prenatal', bookmark).position, { stage: 'homeSetup', step: 0 });
  assert.deepEqual(nextReading(guide, 'labor', bookmark).position, { stage: 'postpartum', step: 4 });
  assert.deepEqual(nextReading(guide, 'keyterms').position, { stage: 'prenatal', step: 0 });
  assert.equal(nextReading(guide, 'keyterms', bookmark).position, bookmark);
  for (const stage of ['postpartum', 'homeSetup', 'dashboard']) {
    assert.equal(nextReading(guide, stage, bookmark), null);
  }
  assert.equal(nextReading({}, 'labor'), null);
});

test('the last selected card round-trips as one anonymous position, and clearing leaves other keys alone', () => {
  const values = new Map([['other', 'untouched']]);
  const browser = { localStorage: {
    getItem: key => values.get(key),
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  } };
  assert.equal(readPosition(guide, browser), null);
  for (const stage of stages) {
    cardsForStage(guide, stage).forEach((card, step) => {
      assert.equal(savePosition({ stage, step, title: card.card.title }, browser), true);
      assert.match(values.get(readerKey), /^\d:\d{1,2}$/);
      assert.deepEqual(readPosition(guide, browser), { stage, step });
    });
  }
  assert.equal(values.size, 2);
  assert.equal(savePosition(null, browser), true);
  assert.equal(readPosition(guide, browser), null);
  assert.deepEqual([...values], [['other', 'untouched']]);
});

test('a bad, stale or unavailable bookmark never selects a fallback or an outside route', () => {
  const blocked = { get localStorage() { throw Error('Storage blocked'); } };
  assert.equal(readPosition(guide, blocked), null);
  assert.equal(savePosition({ stage: 'labor', step: 1 }, blocked), false);
  assert.equal(savePosition(null, blocked), false);
  for (const value of ['0:7', '3:12', '0:-1', '9:0', '1:0x1', '3:01', '__proto__', '/owner-admin', '{}']) {
    assert.equal(readPosition(guide, { localStorage: { getItem: () => value } }), null);
  }
  const unexpected = { localStorage: { setItem: assert.fail } };
  for (const stage of ['dashboard', 'keyterms', '__proto__']) {
    assert.equal(savePosition({ stage, step: 0 }, unexpected), false);
  }
});
