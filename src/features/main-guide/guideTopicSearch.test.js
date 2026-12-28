import test from 'node:test';
import assert from 'node:assert/strict';
import { searchGuideTopics } from './guideTopicSearch.js';

const visitor = Object.freeze({ stage: 'homeSetup', step: 0, title: 'Mete limit sou vizit yo', sourceTitle: 'Visitor Boundaries', description: 'Prepare for visits.' });
const exact = Object.freeze({ stage: 'keyterms', step: 1, title: 'Visitas', sourceTitle: 'Another term', description: 'A topic.' });
const other = Object.freeze({ stage: 'labor', step: 2, title: 'La récupération', sourceTitle: 'Recovery', description: 'Support after birth' });
const entries = Object.freeze([other, visitor, exact]);

test('normalizes accents, punctuation and partial phrases in titles and descriptions', () => {
  assert.deepEqual(searchGuideTopics(entries, 'RECUPERATION'), [other]);
  assert.deepEqual(searchGuideTopics(entries, 'recuper'), [other]);
  assert.deepEqual(searchGuideTopics(entries, 'after birth'), [other]);
  assert.deepEqual(searchGuideTopics(entries, 'support birth'), [other]);
  assert.deepEqual(searchGuideTopics(entries, '   '), []);
  assert.deepEqual(searchGuideTopics(entries, 'nothing matches'), []);
});

test('visitor synonyms find the boundary lesson while exact titles win', () => {
  for (const query of ['visitors', 'visits', 'visiteurs', 'visites', 'vizit', 'vizitè']) {
    assert.equal(searchGuideTopics(entries, query)[0], visitor, query);
  }
  assert.deepEqual(searchGuideTopics(entries, 'visitas').slice(0, 2), [exact, visitor]);
  assert.equal(searchGuideTopics(entries, 'Visitor Boundaries')[0], visitor);
});

test('common feeding synonyms target the existing lactation lesson', () => {
  const lactation = { stage: 'postpartum', step: 2, title: 'Lactation Physiology', sourceTitle: 'Lactation Physiology', description: '' };
  for (const query of ['breastfeeding', 'lactancia', 'allaitement', 'bay tete']) {
    assert.equal(searchGuideTopics([lactation], query)[0], lactation);
  }
});

test('everyday situations lead to the relevant existing household lesson', () => {
  const topics = ['Kitchen and Meal Support', 'Bedroom Recovery Setup', 'Laundry and Cleaning Support', 'Prenatal Home Prep']
    .map(title => ({ title, sourceTitle: title, description: '' }));
  const cases = [
    [visitor, ['family wants to come over', 'people coming over', 'friends dropping by', 'mi familia quiere venir', 'ma famille veut venir', 'fanmi m vle vin wè nou']],
    [topics[0], ['prepare meals', 'cocinar para ella', 'préparer les repas', 'kwit manje pou li']],
    [topics[1], ['help her rest', 'ayudarla a descansar', 'aider à se reposer', 'ede l repoze',
      'How can I help her rest?', '¿Cómo puedo ayudarla a descansar?', 'Comment puis-je l’aider à se reposer ?', 'Kijan m ka ede l pran repo?']],
    [topics[2], ['do the laundry', 'lavar la ropa', 'faire la lessive', 'fè lesiv']],
    [topics[3], ['prepare the house for baby', 'preparar la casa para el bebé', 'préparer la maison pour bébé', 'prepare kay la pou tibebe a']],
  ];
  const all = [visitor, ...topics];
  for (const [expected, queries] of cases) {
    for (const query of queries) assert.equal(searchGuideTopics(all, query)[0], expected, query);
  }
  for (const query of ['family', 'danger', 'chest pain', 'baby']) {
    assert.notEqual(searchGuideTopics(all, query)[0], visitor, query);
  }
  const exactPhrase = { title: 'People coming over', sourceTitle: 'Another lesson', description: '' };
  assert.equal(searchGuideTopics([visitor, exactPhrase], 'people coming over')[0], exactPhrase);
});

test('a literal title wins a punctuation tie and both destinations remain reachable', () => {
  const lesson = { stage: 'postpartum', title: 'DVT & Pulmonary Embolism' };
  const term = { stage: 'keyterms', title: 'DVT / Pulmonary Embolism' };
  assert.deepEqual(searchGuideTopics([lesson, term], term.title), [term, lesson]);
  const same = [lesson, term].map(item => ({ ...item, title: 'Chute hormonale après l’accouchement' }));
  assert.deepEqual(searchGuideTopics(same, same[0].title), same);
});

test('returns original objects without mutating inputs and keeps ties stable', () => {
  const results = searchGuideTopics(entries, 'topic');
  assert.equal(results[0], exact);
  assert.deepEqual(entries, [other, visitor, exact]);
  const tie = [visitor, { ...visitor, step: 3 }];
  assert.deepEqual(searchGuideTopics(tie, 'visitors'), tie);
});
