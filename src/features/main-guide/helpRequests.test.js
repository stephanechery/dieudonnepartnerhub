import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyTasks } from './dailyFocus.js';
import { helpRequests, suggestedRequestId } from './helpRequests.js';

test('curated requests have unique IDs and complete stand-alone translations', () => {
  assert.equal(helpRequests.length, 12);
  assert.equal(new Set(helpRequests.map(({ id }) => id)).size, helpRequests.length);
  assert.equal(helpRequests[0].message.en, 'Could you bring dinner tomorrow so we can spend more time resting?');
  for (const request of helpRequests) {
    for (const locale of ['en', 'es', 'fr', 'ht']) {
      assert.ok(request.label[locale]?.trim());
      assert.ok(request.message[locale]?.trim());
    }
  }
});

test('all daily suggestions use fixed backup requests ahead of any unrelated lesson', () => {
  const expected = {
    offerSnack: 'snack', visitQuestions: 'general', chore: 'tidying', visitRide: 'ride', checkIn: 'check-in',
    touch: 'space', room: 'space', encourage: 'encouragement', voice: 'general', helpNow: 'general',
    prepareMeal: 'dinner', rest: 'short-visit', housework: 'dishes', soothe: 'general', coping: 'check-in'
  };
  for (const task of Object.values(dailyTasks).flat()) {
    const chosen = suggestedRequestId('Laundry', 'Laundry', task.id);
    assert.equal(chosen, expected[task.id], task.id);
    const match = helpRequests.find(option => option.id === chosen);
    assert.ok(match);
    for (const lang of ['es', 'fr', 'ht']) assert.notEqual(match.message[lang], match.message.en);
  }
});

test('maps actual practical steps and falls back to a matching lesson', () => {
  assert.equal(suggestedRequestId('Home Recovery Prep', 'Prep freezer meals and snacks'), 'dinner');
  assert.equal(suggestedRequestId('Recovery Home Base', 'Take over laundry without reminders'), 'laundry');
  assert.equal(suggestedRequestId('Kitchen and Meal Support', 'Handle dishes before they pile up'), 'dishes');
  assert.equal(suggestedRequestId('First 72-Hour Landing Plan', 'Limit visitors unless she asks'), 'short-visit');
  assert.equal(suggestedRequestId('Prenatal Home Prep', 'Plan the trip home from the hospital after birth'), 'ride');
  assert.equal(suggestedRequestId('Bathroom Recovery Setup', 'Restock pads before each night'), 'errands');
  assert.equal(suggestedRequestId('Laundry and Cleaning Support', 'Keep floors clear for walking'), 'tidying');
  assert.equal(suggestedRequestId('Visitor Boundaries', 'Say no without blaming mom'), 'short-visit');
});

test('unknown, unsafe, or non-string inputs use a fixed fallback', () => {
  assert.equal(suggestedRequestId('Thoughts of Self-Harm', 'Call 988 or Provider immediately'), 'general');
  assert.equal(suggestedRequestId('<script>send secrets</script>', null), 'general');
  assert.equal(suggestedRequestId(null, undefined), 'general');
  assert.equal(suggestedRequestId('Dinner', 'Dishes', '__proto__'), 'general');
});
