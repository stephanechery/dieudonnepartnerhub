import test from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyDay, focusDayKey, guideChoices, guideDayKey, hasSavedPlan, midnight, preparation, previousDayKey, readDay, sourceLesson, stageDayKey, writeDay
} from './guideDay.js';
import { dailyTasks, earlierTasks, prioritizeAction, selectAction, suggestedStage } from './dailyFocus.js';
import { readerLabels } from './readerLabels.js';
import { supportStages } from './publicGuide.js';

const choices = guideChoices({ prenatal: { subsections: [{ cards: [
  { title: 'Test', checklist: ['Bring dinner', 'Monitor for large clots'] },
  { title: 'Warning', isEmergency: true, checklist: ['Call now'] }
] }] } });
const until = midnight(new Date(2026, 11, 31, 23, 59, 59));
const day = { ...emptyDay(until), remember: true, actions: [{ ...choices[1], done: true, priority: true }],
  checklist: { meal: true, laundry: true, listen: true } };

test('home resumes only an unfinished selection with a valid current device opt-in', () => {
  const open = { ...day, actions: [...day.actions, { taskId: 'prepareMeal' }] };
  assert.equal(hasSavedPlan(open, until), true);
  assert.equal(hasSavedPlan({ ...day, actions: [{ ...choices[1], done: false }] }, until), true);
  for (const absent of [
    undefined, null, day, { ...day, actions: [] }, { ...open, remember: false },
    { ...open, problem: 'save' }, { ...open, problem: 'clear' },
    { ...open, until: until - 1 }, { ...open, until: until + 1 },
    { ...open, checklist: { prepareMeal: true } }
  ]) assert.equal(hasSavedPlan(absent, until), false);
});

function fixture() {
  const store = new Map([['another-key', 'untouched']]);
  const browser = { localStorage: {
    getItem: key => store.get(key), setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key)
  } };
  return { browser, store };
}

test('explanations match the exact source, excluding generic preparation, watch points and urgent actions', () => {
  const first = { title: 'A', checklist: ['Shared', 'Only here', 'Monitor for large clots'], clinicalInfo: 'A text' };
  const second = { title: 'B', checklist: ['Shared'], clinicalInfo: 'B text' };
  const urgent = { title: 'C', checklist: ['Shared'], isEmergency: true, clinicalInfo: 'C text' };
  const guide = { prenatal: { subsections: [{ cards: [first, urgent] }] }, homeSetup: { subsections: [{ cards: [second] }] } };
  assert.equal(sourceLesson(guide, { title: 'B', action: 'Shared' }), second);
  assert.equal(sourceLesson(guide, { title: 'A', action: 'Shared' }), first);
  for (const entry of [{ title: 'B', action: 'Only here' }, { title: 'C', action: 'Shared' },
    { title: 'A', action: 'Monitor for large clots' }, { title: null, action: preparation },
    { title: null, action: 'Shared' }, { taskId: 'voice' }, undefined]) {
    assert.equal(sourceLesson(guide, entry), null);
  }
});

test('the current stage drives suggestions, with recovery for home and a fallback for mixed terms', () => {
  for (const stage of supportStages) assert.equal(suggestedStage(stage), stage);
  assert.equal(suggestedStage('homeSetup'), 'postpartum');
  assert.equal(suggestedStage('keyterms', 'Labor', 'postpartum'), 'labor');
  assert.equal(suggestedStage('keyterms', 'First Trimester', 'labor'), 'prenatal');
  assert.equal(suggestedStage('keyterms', 'First 14 Days Postpartum'), 'postpartum');
  assert.equal(suggestedStage('keyterms', 'Labor/Postpartum', 'homeSetup'), 'postpartum');
  assert.equal(suggestedStage('keyterms', 'All Stages', 'labor'), 'labor');
  assert.equal(suggestedStage('keyterms'), 'prenatal');
});

test('all 15 localized suggestions can be checked independently without crediting another stage', () => {
  const { browser, store } = fixture();
  const ids = new Set(earlierTasks.map(task => task.id));
  for (const stage of supportStages) {
    assert.equal(dailyTasks[stage].length, 5);
    for (const { id, label } of dailyTasks[stage]) {
      assert.ok(!ids.has(id));
      ids.add(id);
      for (const locale of ['es', 'fr', 'ht']) {
        assert.ok(readerLabels[locale][label]?.trim(), label);
        assert.notEqual(readerLabels[locale][label], label);
      }
      const updated = { ...day, stageOverride: stage, checklist: { [id]: true } };
      assert.equal(writeDay(choices, updated, browser, until), true);
      assert.deepEqual(readDay(choices, browser, until), updated);
    }
  }
  const all = { ...day, checklist: Object.fromEntries([...ids].map(id => [id, true])) };
  assert.equal(writeDay(choices, all, browser, until), true);
  assert.equal(store.get(guideDayKey), until + ':1048575:0:1:22:1');
  assert.deepEqual(readDay(choices, browser, until), all);
  assert.equal(writeDay(choices, { ...day, stageOverride: 'other' }, browser, until), false);
});

test('v1 reads are non-mutating, only migrate on edit, and never credit new tasks', () => {
  const { browser, store } = fixture();
  store.set(previousDayKey, until + ':22:2:1');
  const prior = readDay(choices, browser, until);
  assert.deepEqual(prior, day);
  assert.equal(store.has(guideDayKey), false);
  assert.equal(store.get(previousDayKey), until + ':22:2:1');
  const edited = { ...prior, stageOverride: 'labor', checklist: { ...prior.checklist, touch: true } };
  assert.equal(writeDay(choices, edited, browser, until), true);
  assert.equal(store.has(previousDayKey), false);
  assert.deepEqual(readDay(choices, browser, until), edited);
  store.set(previousDayKey, until + ':31:2:1');
  assert.equal(writeDay(choices, { ...edited, remember: false }, browser, until), true);
  assert.deepEqual([...store], [['another-key', 'untouched']]);
  for (const input of [until + ':32:0:0', (until - 86400000) + ':1:1:0', until + ':22:2:1:3']) {
    store.set(previousDayKey, input);
    assert.equal(readDay(choices, browser, until), null);
    assert.equal(store.has(previousDayKey), false);
  }
});

test('v3 carries over a checked lesson or daily priority without overwriting it on read', () => {
  for (const [suffix, first] of [
    ['2:1:1:0', { ...choices[1], done: true, priority: true }],
    ['0:0:1:11', { taskId: 'touch', priority: true }],
    ['0:0:1:0', null]
  ]) {
    const { browser, store } = fixture();
    const raw = until + ':1046:' + suffix;
    store.set(focusDayKey, raw);
    const prior = readDay(choices, browser, until);
    assert.deepEqual(prior.actions, first ? [first] : []);
    assert.equal(prior.checklist.touch, true);
    assert.equal(prior.stageOverride, 'prenatal');
    assert.equal(store.get(focusDayKey), raw);
    assert.equal(store.has(guideDayKey), false);
    const edited = { ...prior, actions: [...prior.actions, { ...choices[0], done: false }] };
    assert.ok(writeDay(choices, edited, browser, until));
    assert.equal(store.has(focusDayKey), false);
    assert.deepEqual(readDay(choices, browser, until), edited);
  }
});

test('shared actions deduplicate across cards and a stale edit cannot re-add an action or move a different star', () => {
  const a = { ...choices[0], done: false }, b = { ...choices[1], done: true }, c = { taskId: 'rest' };
  const list = [a, b, c].reduce((items, entry) => selectAction(items, entry, true), []);
  assert.equal(selectAction(list, { ...a, title: 'Another card' }, true), list);
  const starred = prioritizeAction(list, b, true);
  assert.deepEqual(starred, [{ ...b, priority: true }, a, c]);
  const moved = prioritizeAction(starred, c, true);
  assert.deepEqual(moved, [{ ...c, priority: true }, b, a]);
  assert.deepEqual(prioritizeAction(moved, c, false), [c, b, a]);
  assert.equal(prioritizeAction(moved, b, false), moved);
  const removed = selectAction(moved, c, false);
  assert.deepEqual(removed, [b, a]);
  assert.equal(prioritizeAction(removed, c, true), removed);
  assert.equal(selectAction(removed, c, false), removed);
  assert.deepEqual(selectAction(removed, { ...a, title: 'Another card' }, false), [b]);
});

test('v4 restores all distinct choices, rejects invalid actions, duplicate IDs and out-of-day plans', () => {
  const { browser, store } = fixture();
  const actions = [...day.actions, { ...choices[0], done: false },
    ...Object.values(dailyTasks).flat().map(task => ({ taskId: task.id }))];
  assert.ok(writeDay(choices, { ...day, actions }, browser, until));
  assert.match(store.get(guideDayKey), /^[\d:]+$/);
  assert.deepEqual(readDay(choices, browser, until), { ...day, actions });
  assert.ok(!writeDay(choices, { ...day, actions: [...actions, actions[1]] }, browser, until));
  assert.ok(!writeDay(choices, { ...day, actions: [...day.actions, { taskId: 'rest', priority: true }] }, browser, until));
  for (const suffix of [':1:0:1', ':1:0:0:22:1:22:0', ':0:0:0:5:0', ':0:0:0:6:1', ':0:0:0:23:1',
    ':1048576:0:0', ':0:4:0', ':0:0:0:6', ':0:0:2:6:0', ':0:0:0:6:9', ':1:1:1:words:0',
    ':0:0:0' + ':22:0'.repeat(2000)]) {
    store.set(guideDayKey, until + suffix);
    assert.equal(readDay(choices, browser, until), null);
    assert.equal(store.has(guideDayKey), false);
  }
  for (const offset of [-86400000, 86400000]) {
    store.set(guideDayKey, (until + offset) + ':1:0:0:22:0');
    assert.equal(readDay(choices, browser, until), null);
  }
});

test('v2 preserves the viewed stage, prior focus and checks until the first edit', () => {
  const { browser, store } = fixture();
  const raw = until + ':1046:2:1:2';
  store.set(stageDayKey, raw);
  const prior = readDay(choices, browser, until);
  assert.deepEqual(prior, { ...day, checklist: { ...day.checklist, touch: true }, stageOverride: 'labor' });
  assert.equal(store.get(stageDayKey), raw);
  assert.equal(store.has(guideDayKey), false);
  const updated = { ...prior, actions: [{ taskId: 'touch' }] };
  assert.equal(writeDay(choices, updated, browser, until), true);
  assert.equal(store.has(stageDayKey), false);
  assert.equal(store.get(guideDayKey), until + ':1046:2:0:11:0');
  assert.deepEqual(readDay(choices, browser, until), updated);
  store.delete(guideDayKey);
  for (const malformed of [raw + ':0', until + ':1048576:2:1:2', until + ':1:2:1:4']) {
    store.set(stageDayKey, malformed);
    assert.equal(readDay(choices, browser, until), null);
    assert.equal(store.has(stageDayKey), false);
  }
});

test('only active daily IDs can be pinned; they never carry an independent completion', () => {
  const { browser } = fixture();
  for (const task of Object.values(dailyTasks).flat()) {
    for (const checklist of [{}, { [task.id]: true }]) {
      const current = { ...day, actions: [{ taskId: task.id }], checklist };
      assert.ok(writeDay(choices, current, browser, until));
      assert.deepEqual(readDay(choices, browser, until), current);
    }
  }
  for (const focus of [{ taskId: 'touch', done: true }, { taskId: 'chore', ...day.actions[0] },
    { taskId: 'water' }, { taskId: 'unknown' }, { taskId: '__proto__' }]) {
    assert.equal(writeDay(choices, { ...day, actions: focus ? [focus] : [] }, browser, until), false);
  }
});

test('off by default; save only a bounded numeric plan until local midnight', () => {
  const { browser, store } = fixture();
  assert.equal(until, new Date(2027, 0, 1).getTime());
  assert.equal(emptyDay().remember, false);
  assert.equal(readDay(choices, browser, until), null);
  assert.equal(store.size, 1);
  assert.equal(writeDay(choices, { ...day, text: 'private', query: 'private' }, browser, until), true);
  assert.equal(store.get(guideDayKey), until + ':22:0:1:22:1');
  assert.deepEqual(readDay(choices, browser, until), day);
  assert.equal(writeDay(choices, { ...day, remember: false }, browser, until), true);
  assert.deepEqual([...store], [['another-key', 'untouched']]);
});

test('a saved checklist can be used without a focus; only the generic step may come from an urgent card', () => {
  assert.deepEqual(choices, [{ title: null, action: preparation }, { title: 'Test', action: 'Bring dinner' }]);
  const { browser } = fixture();
  for (const focus of [null, { ...choices[0], done: false }]) {
    assert.equal(writeDay(choices, { ...day, actions: focus ? [focus] : [] }, browser, until), true);
    assert.deepEqual(readDay(choices, browser, until).actions, focus ? [focus] : []);
  }
  for (const action of ['Call now', 'Monitor for large clots', 'arbitrary input']) {
    assert.equal(writeDay(choices, { ...day, actions: [{ title: 'Test', action, done: false }] }, browser, until), false);
  }
});

test('expired, future, malformed and unknown choices are never restored or carried into another day', () => {
  const { browser, store } = fixture();
  for (const raw of ['invalid', '123', 'text:0:1:0:0:0', until + ':1048576:1:1:0:0', until + ':0:99:0:0:0',
    until + ':0:0:1:0:0', until + ':0:0:2:0:0', until + ':0:0:0:4:0', until + ':0:0:0:prenatal:0',
    until + ':0:0:0:0:5', until + ':0:0:0:0:21', until + ':0:1:0:0:6', until + ':0:0:1:0:11',
    (until - 86400000) + ':0:0:0:0:0', (until + 86400000) + ':5:2:1:3:0']) {
    store.set(focusDayKey, raw);
    assert.equal(readDay(choices, browser, until), null);
    assert.equal(store.has(focusDayKey), false);
  }
  assert.equal(writeDay(choices, day, browser, until + 1), false);
  assert.equal(store.has(guideDayKey), false);
});

test('opt-out tries all storage versions and reports any failure', () => {
  for (const blocked of [previousDayKey, stageDayKey, focusDayKey, guideDayKey]) {
    const { browser, store } = fixture();
    store.set(previousDayKey, until + ':22:2:1');
    store.set(stageDayKey, until + ':22:2:1:0');
    store.set(focusDayKey, until + ':22:2:1:0:0');
    store.set(guideDayKey, until + ':22:0:1:22:1');
    browser.localStorage.removeItem = key => {
      if (key === blocked) throw Error('blocked');
      store.delete(key);
    };
    assert.equal(writeDay(choices, emptyDay(until), browser, until), false);
    assert.deepEqual([...store.keys()], ['another-key', blocked]);
  }
});

test('a restricted legacy check cannot leave a new saved copy after a failed opt-in', () => {
  const { browser, store } = fixture();
  browser.localStorage.getItem = () => { throw Error('denied'); };
  assert.equal(writeDay(choices, day, browser, until), false);
  assert.equal(store.has(guideDayKey), false);
});

test('no storage, access denial and full storage are nonfatal and never report a successful save', () => {
  for (const browser of [{}, { get localStorage() { throw Error('blocked'); } },
    { localStorage: { setItem() { throw Error('full'); } } }]) {
    assert.equal(readDay(choices, browser, until), undefined);
    assert.equal(writeDay(choices, day, browser, until), false);
  }
});
