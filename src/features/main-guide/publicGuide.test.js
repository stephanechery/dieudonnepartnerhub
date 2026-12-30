import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer as http } from 'node:http';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { publicGuidePath, publicGuideStage, supportStages, welcomeCopy } from './publicGuide.js';
import { stageConversations } from './stageConversations.js';
import { publicPaths } from '../public-pages/trafficScope.js';

const locales = ['en', 'es', 'fr', 'ht'];

test('public guide entries round trip, excluding dashboards, arbitrary paths and traffic collection', () => {
  assert.deepEqual(supportStages, ['prenatal', 'labor', 'postpartum']);
  for (const stage of [...supportStages, 'homeSetup', 'keyterms']) {
    const path = publicGuidePath(stage);
    assert.equal(publicGuideStage(path), stage);
    assert.equal(publicGuideStage(path + '/'), stage);
    assert.equal(publicPaths.has(path), false);
  }
  for (const stage of ['dashboard', 'admin', 'unknown', '__proto__', 'constructor', '']) {
    assert.equal(publicGuidePath(stage), null);
    assert.equal(publicGuideStage('/guide/' + stage), null);
  }
  for (const path of ['/', '/guide', '/guide/labor/more', '/partner-dashboard/guides', '/owner-admin']) {
    assert.equal(publicGuideStage(path), null);
  }
});

test('public and bundled guide translations agree on navigation and corrected terminology', () => {
  const readPack = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
  const pack = readPack('../language/main-guide-translations.json');
  assert.deepEqual(readPack('../../../public/main-guide-translations.json'), pack);
  for (const language of ['fr', 'ht']) {
    assert.equal(pack[language]['Labor & Delivery'], welcomeCopy[language].labor[0]);
  }
  assert.doesNotMatch(JSON.stringify(pack.ht), /ti towo bèf/i);
});

test('each language has a complete set of stage-specific questions and paired tips', () => {
  for (const language of locales) {
    const copy = welcomeCopy[language];
    assert.deepEqual(Object.keys(copy).sort(), Object.keys(welcomeCopy.en).sort());
    assert.ok(Object.values(copy).flat().every(text => text.trim()));
    const questions = new Set();
    for (const stage of supportStages) {
      const { intro, prompts } = stageConversations[language][stage];
      assert.ok(intro.trim());
      assert.equal(prompts.length, 3);
      assert.equal(copy[stage].length, 2);
      prompts.forEach(({ question, tip, action }, index) => {
        assert.ok(action.trim());
        assert.notEqual(action, copy.explore);
        assert.match(question, /\?$/);
        assert.ok(tip.trim());
        questions.add(question);
        if (language !== 'en') {
          const original = stageConversations.en[stage];
          assert.notEqual(intro, original.intro);
          assert.notEqual(question, original.prompts[index].question);
          assert.notEqual(tip, original.prompts[index].tip);
          assert.notEqual(action, original.prompts[index].action);
        }
      });
    }
    assert.equal(questions.size, 9);
  }
});

test('home, guide opener and public links render in all four languages without a sign-in', async t => {
  const server = await createServer({
    configFile: false, envFile: false, appType: 'custom',
    server: { middlewareMode: true, hmr: { server: http() }, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { FamilyHome, WelcomeHeader, WelcomeFooter, ConversationStarters, ReaderBookmark } =
    await server.ssrLoadModule('/src/features/main-guide/PublicWelcome.jsx');
  const { GuideActions } = await server.ssrLoadModule('/src/features/main-guide/GuideActions.jsx');
  const options = locales.map(code => ({ code, label: code }));
  const render = (component, props) => renderToStaticMarkup(createElement(component, props));
  for (const language of locales) {
    const copy = welcomeCopy[language];
    const home = render(FamilyHome, { language });
    assert.ok(home.includes(copy.title) && home.includes(copy.accent));
    assert.match(home, /id="explore-guide" href="#family-stage-title"/);
    const returning = render(FamilyHome, { language, onResume: () => {} });
    assert.ok(returning.includes(copy.continueGuide) && !returning.includes(copy.explore));
    for (const onResume of [null, () => {}]) {
      const saved = render(GuideActions, {
        resumeSavedPlan: () => true, actions: [{ title: 'Private topic', action: 'Private action' }],
        children: createElement(FamilyHome, { language, onResume })
      });
      assert.equal(saved.match(/id="explore-guide"/g).length, 1);
      assert.match(saved, /aria-haspopup="dialog"/);
      assert.ok(saved.includes(copy.continuePlan) && saved.includes(copy.enter));
      assert.ok(!saved.includes(copy.continueGuide) && !saved.includes(copy.explore));
      assert.doesNotMatch(saved, /Private topic|Private action|guide-checklist|<dialog/);
    }
    assert.ok(!home.includes(copy.continueGuide));
    assert.equal(returning.match(/id="choose-/g).length, 3);
    assert.doesNotMatch(returning, /reader-bookmark|Visitor Boundaries|<dialog/);
    assert.match(home, /id="family-stage-title" tabindex="-1"/i);
    assert.equal(render(ReaderBookmark, { language }), '');
    const bookmark = render(ReaderBookmark, { language, position: { stage: 'homeSetup', step: 10 } });
    assert.ok(bookmark.includes(copy.resume) && bookmark.includes(copy.clear));
    assert.ok(bookmark.includes(copy.homeSetup) && bookmark.includes(copy.card + ' 11'));
    assert.doesNotMatch(bookmark, /completed|progress|Visitor Boundaries/i);
    assert.doesNotMatch(home, /reader-bookmark/);
    assert.match(home, /href="\/partner-dashboard"/);
    assert.match(home, /href="\/guide\/prenatal"/);
    assert.match(home, /family-first-768.webp 768w/);
    assert.doesNotMatch(home, /owner-admin|<blockquote/);
    const choices = [...home.matchAll(/id="choose-([^"]+)" href="([^"]+)"/g)];
    assert.deepEqual(choices.map(([, id, path]) => [id, path]), supportStages.map(id => [id, publicGuidePath(id)]));
    const footer = render(WelcomeFooter, { language, matchUrl: 'https://dieudonnematch.org' });
    assert.match(footer, /href="\/privacy"/);
    assert.match(footer, /target="_blank" rel="noopener noreferrer"/);
    const header = render(WelcomeHeader, { language, options: locales.map(code => ({code, label:code})) });
    assert.match(header, /href="\/partner-orgs"/);
    assert.match(header, /href="\/partner-demo"/);
    assert.ok(header.includes('aria-label="' + copy.language + '"'));
    assert.ok(header.includes('aria-label="' + copy.menu + '"'));
    for (const stage of supportStages) {
      const guide = render(ConversationStarters, { stage, language });
      const first = stageConversations[language][stage].prompts[0];
      assert.ok(guide.includes(first.question) && guide.includes(first.tip));
      stageConversations[language][stage].prompts.forEach((prompt, index) => {
        const panel = render(ConversationStarters, { stage, language, index });
        assert.ok(panel.includes(prompt.question) && panel.includes(prompt.action));
        for (const second of locales) {
          const pair = render(GuideActions, {
            language, options, second, translateText: value => value, setSecond: () => {},
            children: createElement(ConversationStarters, { stage, language, index })
          });
          const other = stageConversations[second][stage].prompts[index];
          assert.equal(pair.match(/<blockquote>/g).length, language === second ? 1 : 2);
          assert.ok(pair.includes(prompt.question) && pair.includes(prompt.tip));
          assert.ok(pair.includes(other.question) && pair.includes(other.tip));
          assert.equal(pair.match(/aria-controls="guide-cards"/g).length, 1);
          if (second !== language) assert.ok(pair.includes('conversation-translation" lang="' + second + '"'));
        }
      });
      assert.ok(guide.includes(copy.previous) && guide.includes(copy.next));
      assert.ok(guide.includes('1 ' + copy.of + ' 3'));
      assert.match(guide, /aria-live="polite" aria-atomic="true"/);
      assert.match(guide, /aria-controls="guide-cards"/);
      const image = { prenatal: 'conversation-starters', labor: 'labor-support', postpartum: 'after-birth' }[stage];
      const choice = home.split('id="choose-' + stage + '"')[1].split('</a>')[0];
      assert.ok(choice.includes('src="/assets/' + image + '-stage.webp"'));
      assert.match(choice, /<img [^>]*alt=""/);
      assert.ok(!home.includes(image + '.webp') && !home.includes(image + '-768.webp'));
      assert.ok(guide.includes(image + '-768.webp 768w'));
      for (const suffix of ['-stage.webp', '-768.webp', '.webp']) {
        const webp = readFileSync(new URL('../../../public/assets/' + image + suffix, import.meta.url));
        assert.equal(webp.toString('ascii', 8, 12), 'WEBP');
        if (suffix === '-stage.webp') assert.ok(webp.length < 40 * 1024, image + ' thumbnail exceeds 40 KiB');
      }
      assert.match(guide, new RegExp('value="' + stage + '" selected'));
      assert.doesNotMatch(guide, /<input|<textarea|<form/);
    }
  }
});
