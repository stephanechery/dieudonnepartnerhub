import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer as http } from 'node:http';
import { after, before, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { readerLabels } from './readerLabels.js';
import { dailyGuidance } from './dailyGuidance.js';
import { checklistSummary, dailyTasks, planPreview } from './dailyFocus.js';
import { supportStages, welcomeCopy } from './publicGuide.js';

let server, tools, reader, SupportPack, GuideActions, GuideSupportPlan, HelpRequest, DailyTask;
const render = (component, props) => renderToStaticMarkup(createElement(component, props));
const translateText = text => text;
const guideData = { prenatal: { title: 'Prenatal Support' }, labor: { title: 'Labor' } };
const cards = ['One', 'Two'].map(title => ({ id: title, card: { title, checklist: ['Help'] } }));
const props = {
  guideData, cards, guideStep: 1, activeStage: 'prenatal', language: 'en', translateText,
  checklist: { a: true }, supportTasks: [{ id: 'a', label: 'First' }, { id: 'b', label: 'Second' }]
};

before(async () => {
  server = await createServer({
    configFile: false, envFile: false, appType: 'custom',
    server: { middlewareMode: true, hmr: { server: http() }, watch: null },
    optimizeDeps: { noDiscovery: true }
  });
  const load = file => server.ssrLoadModule('/src/features/main-guide/' + file + '.jsx');
  tools = await load('MainGuideSupportTools');
  reader = await load('MainGuideLearningCard');
  SupportPack = (await load('SupportPack')).default;
  GuideActions = (await load('GuideActions')).GuideActions;
  GuideSupportPlan = (await load('GuideSupportPlan')).default;
  HelpRequest = (await load('HelpRequest')).default;
  DailyTask = (await load('DailyTask')).default;
});
after(() => server?.close());

test('the selected desktop tab owns a visible pane and the current step is named', () => {
  for (const mode of ['guide', 'support']) {
    const html = render(tools.MainGuideDesktopPane, { ...props, mode });
    assert.equal(html.match(/role="tab"/g).length, 2);
    assert.equal(html.match(/role="tabpanel"/g).length, 2);
    assert.equal(html.match(/aria-selected="true"/g).length, 1);
    const [, id, panel] = html.match(/id="([^"]+)" role="tab" aria-controls="([^"]+)" aria-selected="true"/);
    assert.ok(id.endsWith(mode));
    assert.ok(html.includes('id="' + panel + '" role="tabpanel" aria-labelledby="' + id + '">'));
    assert.match(html, /aria-current="true"><span>2<\/span>Two/);
    assert.match(html, /aria-expanded="true"/);
  }
});

test('suggestions alone keep their checks without implying any plan or a completion goal', () => {
  for (const [checklist, n] of [[{}, 0], [{ b: true }, 1], [{ a: true, b: true }, 2]]) {
    const html = render(tools.MainGuideDesktopPane, { ...props, mode: 'support', checklist });
    assert.equal((html.match(/aria-pressed="true"/g) || []).length, n);
    assert.doesNotMatch(html, /<progress|guide-explore|followed through|Up next/);
    assert.ok(html.includes('role="status">Choose an action to start your plan.'));
    for (const label of ['Partner Tips', 'Copy a phrase', 'Today’s checklist']) assert.ok(html.includes(label));
    assert.doesNotMatch(html, /Reminders|My Notes/);
    assert.match(html, /aria-expanded="false" aria-controls="[^"]+"><span class="guide-quick-count"><svg[^>]+lucide-clipboard-list/);
    assert.doesNotMatch(html, /\d+ of \d+/);
  }
});

test('search is inside the outline, and a selected action counts independently from the five daily tasks', () => {
  for (const done of [true, false]) {
    const focus = { title: 'Two', action: 'Help', done };
    const html = render(GuideActions, {
      actions: [focus], translateText,
      children: createElement(tools.MainGuideDesktopPane, { ...props, mode: 'support' })
    });
    assert.match(html, /role="search"[\s\S]*type="search"[^>]*aria-label="Find a topic"/);
    assert.equal(html.match(/class="guide-chosen"/g).length, 1);
    assert.ok(html.includes('value="' + (done ? 1 : 0) + '" max="1"'));
    assert.ok(html.includes(done ? 'You followed through on your plan today.' : '0 of 1 completed'));
    assert.equal(html.includes('Up next'), !done);
    assert.match(html, /class="guide-explore" aria-expanded="false"/);
    assert.match(html, /Remove from my actions/);
    assert.match(html, /Ask someone for help/);
    assert.doesNotMatch(html, /sms:|<textarea/);
  }
});

test('each localized checklist shows only active tasks and the personal actions, with earlier work separate', () => {
  for (const language of ['en', 'es', 'fr', 'ht']) {
    const t = text => readerLabels[language]?.[text] || text;
    for (const stage of supportStages) {
      const checklist = { water: true, offerSnack: true, encourage: true, coping: true };
      const html = render(GuideActions, {
        actions: [{ title: 'Two', action: 'Help', done: true }], stageOverride: stage, translateText: t,
        children: createElement(tools.MainGuideDesktopPane, {
          ...props, mode: 'support', language, translateText: t, checklistStage: stage,
          supportTasks: dailyTasks[stage], checklist
        })
      });
      assert.ok(html.includes('value="1" max="1"'));
      assert.ok(html.includes('role="status">' + t('You followed through on your plan today.')));
      assert.ok(html.includes(t('Explore more actions ({count})').replace('{count}', 5)));
      assert.ok(html.includes(t('Suggested actions')));
      assert.ok(html.includes(t('Follow the guide')));
      assert.ok(html.includes(t('Earlier today') + ' (1)'));
      assert.ok(html.includes(t('Checks stay with each stage.')));
      assert.ok(html.includes('value="' + stage + '" selected="">' + welcomeCopy[language][stage][0].replace('&', '&amp;')));
      for (const group of supportStages) {
        for (const { label } of dailyTasks[group]) assert.equal(html.includes(t(label)), group === stage, label);
      }
    }
  }
});

test('moving a checked suggestion between lists never duplicates it or changes its completion', () => {
  for (const stage of supportStages) {
    const tasks = dailyTasks[stage];
    for (const task of tasks) {
      const checklist = { [task.id]: true };
      const focus = { taskId: task.id };
      for (const shown of supportStages) {
        const summary = checklistSummary(dailyTasks[shown], checklist, [focus]);
        assert.equal(summary.completed, 1);
        assert.equal(summary.total, 1);
        assert.equal(summary.selected[0].task.id, task.id);
        assert.ok(!summary.remaining.some(other => other.id === task.id));
        assert.equal(checklistSummary(dailyTasks[shown], {}, [focus]).completed, 0);
        assert.equal(checklistSummary(dailyTasks[shown], checklist, []).completed, 0);
      }
    }
  }
});

test('daily suggestions keep a single localized row with optional guidance and an accurate shortcut count', () => {
  for (const language of ['en', 'es', 'fr', 'ht']) {
    const t = label => language === 'en' ? label : readerLabels[language][label] || label;
    for (const stage of supportStages) {
      const tasks = dailyTasks[stage];
      const taskId = tasks[2].id;
      const html = render(GuideActions, {
        actions: [{ taskId }], translateText: t, language,
        children: createElement(tools.MainGuideDesktopPane, {
          ...props, mode: 'support', language, translateText: t, checklistStage: stage,
          supportTasks: tasks, checklist: { [taskId]: true }
        })
      });
      assert.equal(html.match(/class="guide-chosen"/g)?.length, 1);
      assert.equal(html.match(/class="guide-how"/g)?.length, 5);
      assert.equal(html.match(/aria-pressed="true"/g)?.length, 1);
      assert.ok(html.includes('value="1" max="1"'));
      assert.ok(html.includes('<span>1 ' + welcomeCopy[language].of + ' 1</span>'));
      assert.ok(html.includes(t('Explore more actions ({count})').replace('{count}', 4)));
      for (const { id, label } of tasks) {
        assert.ok(html.includes(t('Show me how') + ': ' + t(label)));
        for (const field of ['how', 'say']) {
          const text = dailyGuidance[language][id][field];
          assert.ok(text.trim());
          assert.ok(!html.includes(text));
          if (language !== 'en') assert.notEqual(text, dailyGuidance.en[id][field]);
        }
      }
    }
  }
});

test('multiple card choices share one shortcut, and collapsed actions still count in every language', () => {
  for (const language of ['en', 'es', 'fr', 'ht']) {
    const t = label => readerLabels[language]?.[label] || label;
    const actions = [
      { title: 'Two', action: 'Help', done: false, priority: true },
      { title: 'One', action: 'Listen', done: true },
      { taskId: 'touch' },
      { title: 'Two', action: 'Hidden action', done: true }
    ];
    const context = { language, translateText: t, actions };
    const item = { title: 'Two', checklist: ['Help', 'Listen', 'Hidden action', 'New action'] };
    const sections = [{ kind: 'help', name: 'Ways to help', actions: item.checklist }];
    const plan = render(GuideActions, { ...context,
      children: createElement(GuideSupportPlan, { item, sections, translateText: t })
    });
    assert.equal(plan.match(/class="guide-pin" aria-pressed="true"/g)?.length, 3);
    assert.equal(plan.match(/class="guide-open-checklist"/g)?.length, 1);
    assert.ok(plan.includes(t('Choose actions for today’s checklist. Select again to remove.')));
    assert.ok(plan.includes(t('On your checklist: {count}').replace('{count}', 4)));
    const html = render(GuideActions, { ...context,
      children: createElement(tools.MainGuideDesktopPane, { ...props, mode: 'support', language, translateText: t,
        checklistStage: 'labor', supportTasks: dailyTasks.labor, checklist: { touch: true } })
    });
    assert.ok(html.includes('value="3" max="4"'));
    assert.ok(html.includes(t('{done} of {total} completed').replace('{done}', 3).replace('{total}', 4)));
    assert.equal(html.split('>' + t('Up next') + '<').length - 1, 1);
    assert.ok(html.includes(t('My actions today') + ' (4)'));
    assert.ok(!html.includes(t('Star one action to keep it first.')));
    assert.equal(html.match(/class="guide-star"/g)?.length, 3);
    assert.equal(html.match(/class="guide-star"[^>]*aria-pressed="true"/g)?.length, 1);
    assert.equal(html.match(/class="guide-remove"/g)?.length, 3);
    assert.ok(html.includes(t('Show all ({count})').replace('{count}', 4)));
    assert.doesNotMatch(html, /Hidden action/);
    if (language !== 'en') {
      for (const label of ['My actions today', 'Suggested actions', 'Add to my actions', 'Remove from my actions',
        'Priority', 'Star one action to keep it first.', 'Show all ({count})', 'Show fewer',
        'Choose an action to start your plan.', 'Up next', 'Explore more actions ({count})',
        'You followed through on your plan today.', 'All suggestions for this stage are in your plan.',
        'View guide explanation', '{done} of {total} completed',
        'Choose actions for today’s checklist. Select again to remove.', 'On your checklist: {count}']) {
        assert.notEqual(t(label), label);
        assert.deepEqual(t(label).match(/{\w+}/g), label.match(/{\w+}/g));
      }
    }
  }
});

test('the next unfinished choice is visible even when the priority and first rows are complete', () => {
  const actions = ['One', 'Two', 'Three', 'Four', 'Five'].map((action, i) =>
    ({ title: 'Example', action, priority: i === 0, done: i < 3 }));
  for (const shown of supportStages) {
    const { completed, total, selected, next } = checklistSummary(dailyTasks[shown], { coping: true }, actions);
    assert.equal(completed, 3);
    assert.equal(total, 5);
    assert.equal(next.entry, actions[3]);
    assert.deepEqual(planPreview(selected, next).map(row => row.entry.action), ['One', 'Two', 'Four']);
    assert.deepEqual(selected.map(row => row.entry), actions);
    const undone = actions.map(action => ({ ...action, done: false }));
    assert.equal(checklistSummary(dailyTasks[shown], {}, undone).next.entry, undone[0]);
    assert.equal(checklistSummary(dailyTasks[shown], {}, []).next, undefined);
  }
});

test('guide explanations use their original language map and warning without changing the task', () => {
  const lesson = { title: 'Example', clinicalInfo: 'Original explanation' };
  const entry = { title: lesson.title, action: 'Bring dinner' };
  const html = render(DailyTask, { lesson, entry, t: text => 'FR ' + text, expanded: true, checked: false, upNext: true });
  assert.match(html, /aria-label="FR View guide explanation: FR Bring dinner"/);
  assert.match(html, /FR Original explanation/);
  assert.match(html, /FR When to contact the care team/);
  assert.doesNotMatch(html, /aria-pressed="true"|<a |<dialog/);
});

test('a quick answer keeps the warning, without rendering the other answers until requested', () => {
  const selected = { kind: 'say', name: 'What to say', text: 'Sample phrase' };
  const sections = [selected, { kind: 'ask', name: 'What to ask', text: 'Sample question' }];
  const plan = { item: { title: 'One' }, sections, translateText };
  const quick = render(GuideSupportPlan, { ...plan, selected });
  assert.match(quick, /Sample phrase/);
  assert.doesNotMatch(quick, /Sample question/);
  assert.match(quick, /View support plan/);
  assert.match(quick, /When to contact the care team/);
  const full = render(GuideSupportPlan, plan);
  assert.match(full, /Sample phrase[\s\S]*Sample question/);
  assert.doesNotMatch(full, /View support plan/);
});

test('urgent actions stay visible in quick answers and cannot become deferred tasks or requests', () => {
  const item = { title: 'Urgent example', isEmergency: true, checklist: ['Immediate example action'] };
  const selected = { kind: 'say', name: 'What to say', text: 'Sample phrase' };
  const sections = [{ kind: 'help', name: 'Ways to help', actions: item.checklist }, selected];
  const html = render(GuideActions, {
    language: 'en', options: [{ code: 'en', label: 'English' }, { code: 'fr', label: 'Français' }], translateText,
    children: createElement(GuideSupportPlan, { item, sections, translateText, selected })
  });
  assert.match(html, /data-urgent="true"[\s\S]*Sample phrase[\s\S]*<li lang="en">Immediate example action<\/li>/);
  assert.equal(html.match(/class="guide-pin"/g).length, 1);
  assert.match(html, /For preparation only/);
  assert.match(html, /<option lang="fr" value="fr">Français/);
  assert.doesNotMatch(html, /Ask someone for help|<option lang="en"/);
});

test('daily task copy belongs to the selected languages and only the check toggles completion', () => {
  const options = ['en', 'es', 'fr', 'ht'].map(code => ({ code, label: code }));
  for (const { code: language } of options) {
    const t = value => readerLabels[language]?.[value] || value;
    for (const { code: second } of options) {
      if (language === second) continue;
      const task = dailyTasks.labor[0];
      const html = render(GuideActions, {
        options, language, second, translateText: t,
        children: createElement(DailyTask, { language, task, checked: false, expanded: true, entry: { taskId: task.id }, urgent: true, t })
      });
      assert.match(html, /class="guide-task-check" aria-pressed="false"/);
      assert.match(html, /class="guide-how" aria-expanded="true"/);
      assert.equal(html.match(/class="guide-task-check" aria-pressed=/g).length, 1);
      assert.match(html, /class="guide-star"[^>]*aria-pressed="false"/);
      assert.equal(html.match(/<blockquote /g).length, 2);
      for (const lang of [language, second]) {
        assert.ok(html.includes(render('blockquote', { lang, children: createElement('q', null, dailyGuidance[lang][task.id].say) })));
        assert.ok(html.includes(t('Copy phrase') + ': ' + lang));
      }
      assert.ok(html.includes(t('Also show in')));
      assert.doesNotMatch(html, /guide-request-link/);
    }
  }
});

test('the four localized task editors offer a preview before any handoff', () => {
  for (const language of ['en', 'es', 'fr', 'ht']) {
    const t = value => readerLabels[language]?.[value] || value;
    const options = ['en', 'es', 'fr', 'ht'].map(code => ({ code, label: code }));
    const html = render(HelpRequest, { initialId: 'dinner', language, options, translateText: t });
    assert.ok(html.includes(t('Message language')));
    assert.match(html, new RegExp('<textarea[^>]*lang="' + language + '"'));
    assert.ok(html.includes(t('Preview message')));
    for (const label of ['When', 'Today', 'Tomorrow', 'This week',
      'Each task, time and language has its own draft. Leave out private details.']) {
      assert.ok(html.includes(t(label)));
    }
    for (const label of ['Completed', 'When', 'Today', 'Tomorrow', 'This week', 'Discard your edits?',
      'Discarding clears all edits to this request.', 'Keep editing', 'Discard']) {
      if (language !== 'en') assert.notEqual(t(label), label);
    }
    assert.equal(html.match(/<select/g).length, 3);
    assert.equal(html.match(/<option /g).length, 12 + 3 + 4);
    assert.doesNotMatch(html, /sms:|mailto:|<form/);
  }
});

test('each stage presents its own actions and a single full pack', () => {
  for (const [activeStage, title, cta] of [
    ['prenatal', 'Prenatal Support Builder', 'Get Support Pack'],
    ['labor', 'Labor Coaching Pack', 'Get Instant Coach Pack'],
    ['postpartum', 'Postpartum Meal Builder', 'Get Instant Meal Pack'],
    ['homeSetup', 'Postpartum Meal Builder', 'Get Instant Meal Pack']
  ]) {
    const html = render(tools.MainGuideDesktopPane, { ...props, mode: 'support', activeStage });
    assert.ok(html.includes(title) && html.includes(cta));
    assert.ok(html.indexOf('Support for this moment') < html.indexOf(title));
    assert.match(html, /<details class="guide-builder guide-more"><summary>/);
    assert.equal(html.match(/class="guide-primary"/g).length, 1);
    assert.equal(html.includes('Recovery Home Planner'), ['postpartum', 'homeSetup'].includes(activeStage));
  }
});

test('selected pack topic is addressable without losing the rest of the text', () => {
  const text = 'Topic\n\nFirst:\n- First option\n\nSecond:\n- Second option';
  const markup = render(SupportPack, { text, focus: 'Second', translateText });
  assert.match(markup, /data-pack-focus="true">Second/);
  assert.equal(markup.match(/data-pack-focus/g).length, 1);
  assert.ok(markup.includes('<li>First option</li>') && markup.includes('<li>Second option</li>'));
  assert.ok(markup.indexOf('Second option') < markup.indexOf('First option'));
});

const sample = {
  stageTitle: 'Prenatal Support', cardNumber: 2, totalCards: 7, canBack: true, canNext: true, translateText,
  item: { title: 'Example', checklist: ['One', 'Two'], scenario: 'Example situation', myth: 'Example myth', fact: 'Example fact' },
  structured: { definition: 'Example summary', bodyChanges: 'Example details' }
};

test('a lesson retains its position and care-team warning while revealing every action, scenario and comparison', () => {
  const front = render(reader.MainGuideLearningCard, { ...sample, featuredAction: 'Two' });
  const back = render(reader.MainGuideLearningCard, { ...sample, isFlipped: true });
  assert.match(front, /What is happening/);
  assert.match(front, /<strong lang="en">Two<\/strong>/);
  assert.match(front, /What to say/);
  for (const html of [front, back]) {
    assert.ok(html.includes('Card 2 of 7'));
    assert.equal(html.match(/data-read-to="true"/g).length, 2);
    assert.equal(html.match(/When to contact the care team/g).length, 1);
    assert.match(html, /Call promptly for severe pain, bleeding, fluid leakage, fainting, or a concern that feels urgent\./);
    assert.doesNotMatch(html, /completed|progress/i);
  }
  assert.match(back, /<li lang="en">One<\/li><li lang="en">Two<\/li>/);
  for (const value of ['Example situation', 'Example myth', 'Example fact', 'Back to lesson', 'Next card']) assert.ok(back.includes(value));
});

test('terms retain the exact supplied alert and the explanatory content on both sides', () => {
  const term = {
    ...sample, sectionTitle: 'Definitions', canNext: false, nextStep: { label: 'Return to saved card' },
    item: { term: 'Example term', stage: 'Pregnancy', partnerTips: ['A', 'B'], deepDive: 'Details', redFlag: 'Exact supplied warning.' },
    structured: { ...sample.structured, clinicalSignificance: 'Significance', motherImpact: 'Impact' }
  };
  const front = render(reader.MainGuideTermCard, term);
  const back = render(reader.MainGuideTermCard, { ...term, isFlipped: true });
  for (const html of [front, back]) {
    assert.match(html, /Exact supplied warning\./);
    assert.match(html, /Term 2 of 7/);
    assert.match(html, /class="guide-primary">Return to saved card/);
    assert.doesNotMatch(html, /class="guide-primary" disabled/);
  }
  assert.match(front, /Significance/);
  assert.match(back, /<li lang="en">A<\/li><li lang="en">B<\/li>/);
  for (const value of ['Clinical Meaning', 'Details', 'Mother Impact', 'Back to term']) assert.ok(back.includes(value));
  assert.ok(render(reader.MainGuideTermCard, { ...term, canNext: true, isFlipped: true }).includes('Next term'));
});

test('App wires the existing support operations and does not start speech on flip', async () => {
  const app = await readFile(new URL('../../App.jsx', import.meta.url), 'utf8');
  for (const operation of ['useGuideDay(guideData)', 'onToggleTask: today.onToggleTask', "handleAiAction('coach', focus)", "handleAiAction('meal', focus)", "openPrenatalSupportPack('', focus)", 'openCurrentPartnerTips']) {
    assert.ok(app.includes(operation));
  }
  assert.doesNotMatch(app, /guideStepPercent|termStepPercent|if \(!isFlipped\) return;\s*primeTtsAudio/);
});

test('all reader controls have a label in each supported locale and glossary fallbacks retain a language', () => {
  for (const language of ['es', 'fr', 'ht']) {
    const labels = readerLabels[language];
    for (const key of Object.keys(readerLabels.es)) assert.ok(labels[key]?.trim(), language + ': ' + key);
    const term = {
      ...sample, language, translateText: key => labels[key] || key,
      sectionTitle: 'Definitions', item: { term: 'Example', stage: 'Pregnancy', partnerTips: ['One'], redFlag: 'Original text.' }
    };
    const html = render(reader.MainGuideTermCard, term);
    assert.ok(html.includes(labels['Some details are in English.']));
    assert.ok(html.includes('<p lang="en">Original text.</p>'));
  }
});
