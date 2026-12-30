import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Activity, Baby, BookOpen, BookText, CalendarCheck, Check, ChevronDown, Copy,
  ChevronRight, CircleHelp, ClipboardList, Droplets, HandHeart, Heart, HeartHandshake,
  House, MessageCircle, MessagesSquare, NotebookPen, Package, Search, ShieldCheck, Utensils, Wrench, X
} from 'lucide-react';
import GuideDialog, { GuideSelect, openFromButton } from './GuideDialog';
import DailyTask, { usePhraseCopy } from './DailyTask';
import { actionKey, checklistSummary, dailyTasks, earlierTasks, planPreview, planPreviewSize } from './dailyFocus';
import { sourceLesson } from './guideDay';
import { supportStages, welcomeCopy } from './publicGuide';
import GuideSupportPlan, { CareTeamWarning } from './GuideSupportPlan';
import { lessonSupport, termDefinition } from './lessonSupport';
import { cardsForStage } from './publicReader';
import { searchGuideTopics } from './guideTopicSearch';
import { AskForHelp, useGuideActions } from './GuideActions';
import MainGuideMobilePathNav, { GuideSheet } from './MainGuideMobilePathNav';

const stages = {
  prenatal: Heart,
  labor: Activity,
  postpartum: Baby,
  homeSetup: House,
  keyterms: BookText,
  dashboard: ClipboardList
};

function GuideOutline({ activeStage, cards, guideData, guideTerms, guideStep, onSelectCard, onSelectStage, onSelectTopic, translateText: t, dismiss }) {
  const [query, setQuery] = useState('');
  const input = useRef(null);
  const searching = Boolean(query.trim());
  const results = searching ? searchGuideTopics(
    ['prenatal', 'labor', 'postpartum', 'homeSetup', 'keyterms'].flatMap(stage =>
      (stage === 'keyterms' ? guideTerms : cardsForStage(guideData, stage)).map(({ card }, step) => ({
        stage, step, title: t(card.title), sourceTitle: card.title,
        description: t(card.term ? termDefinition(card) : card.description)
      }))
    ), query
  ) : [];

  const clear = () => {
    setQuery('');
    input.current.focus();
  };
  const choose = ({ stage, step }) => {
    setQuery('');
    setCollapsed(false);
    dismiss?.();
    onSelectTopic(stage, step);
  };
  const searchKey = event => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape' && query) {
      event.preventDefault();
      clear();
    } else if (event.key === 'Enter' && event.target === input.current && results.length) {
      event.preventDefault();
      // Some localized lessons and definitions have the very same title.
      // Keep the stage labels on screen so Enter doesn't silently pick one.
      if (results[0].title === results[1]?.title) {
        event.currentTarget.querySelector('.guide-matches button')?.focus();
      } else {
        choose(results[0]);
      }
    }
  };
  const [collapsed, setCollapsed] = useState(false);
  const listId = useId();
  const selected = useRef(null);

  useEffect(() => {
    // Only scroll the outline, never the reading page. A tab can become
    // visible after a card changes, or the layout can switch on rotation.
    const button = selected.current;
    const panel = button?.closest('[role="tabpanel"], .guide-dialog-body');
    if (!panel || collapsed) return;
    const reveal = () => {
      if (!panel.clientHeight) return;
      const row = button.getBoundingClientRect();
      const pane = panel.getBoundingClientRect();
      const bar = panel.querySelector('.guide-find');
      if (row.top < (bar?.getBoundingClientRect().bottom ?? pane.top) || row.bottom > pane.bottom) {
        panel.scrollTop += row.top - pane.top - (pane.height - row.height) / 2;
      }
    };
    const observer = new ResizeObserver(reveal);
    observer.observe(panel);
    reveal();
    return () => observer.disconnect();
  }, [guideStep, collapsed, searching]);

  return (
    <nav aria-label={t('Explore main guide')} className="guide-outline" data-no-translate="true" onKeyDown={searchKey}>
      <div className="guide-find" role="search">
        <Search aria-hidden="true" size={19} />
        <input ref={input} type="search" value={query}
          onChange={event => {
            // A long outline may be scrolled to a saved card under the sticky field.
            event.target.closest('[role="tabpanel"], .guide-dialog-body').scrollTop = 0;
            setQuery(event.target.value);
          }}
          autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={100} enterKeyHint="search"
          aria-label={t('Find a topic')} placeholder={t('Find a topic')} />
        {query && <button type="button" aria-label={t('Clear search')} onClick={clear}><X size={18} aria-hidden="true" /></button>}
      </div>
      <p role="status" className="guide-match-count">
        {searching && (results.length ? t('Results: {count}').replace('{count}', results.length) : t('No match. Try another word.'))}
      </p>
      {searching ? (
        <ul className="guide-matches">
          {results.map(result => (
            <li key={result.stage + result.step}>
              <button type="button" onClick={() => choose(result)}>
                <span>{result.title}<small>{t(guideData[result.stage].title)}</small></span>
                <ChevronRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : Object.entries(stages).map(([key, Icon]) => {
        if (!guideData[key] || (!dismiss && key === 'dashboard')) return null;
        const current = key === activeStage;
        const expanded = current && !collapsed;
        return (
          <div key={key}>
            <button
              type="button"
              aria-current={current ? 'step' : undefined}
              aria-expanded={current ? expanded : undefined}
              aria-controls={current ? listId : undefined}
              onClick={() => {
                if (current) return setCollapsed(!collapsed);
                dismiss?.();
                onSelectStage(key);
              }}
            >
              <Icon aria-hidden="true" />
              <span>{t(guideData[key].title)}</span>
              {expanded ? <ChevronDown aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
            </button>
            {current && (
              <ol id={listId} hidden={collapsed}>
                {cards.map(({ id, card }, index) => (
                  <li key={id}>
                    <button
                      type="button"
                      ref={guideStep === index ? selected : undefined}
                      aria-current={guideStep === index ? 'true' : undefined}
                      onClick={() => { dismiss?.(); onSelectCard(index); }}
                    >
                      <span>{index + 1}</span>{t(card.title)}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function GuideChecklistDialog(props) {
  const today = useGuideActions();
  const focusRef = useRef(null);
  const t = props.translateText;
  if (!today.checklistDialog) return null;
  const { urgent, fallback } = today.checklistDialog;
  return (
    <GuideDialog className="guide-result guide-checklist" title={t('Today’s checklist')} closeLabel={t('Close')}
      onClose={() => today.setChecklistDialog(null)} fallbackFocus={fallback}>
      <div className="guide-tools">
        <PartnerFocus {...props} focusRef={focusRef} urgent={urgent} dialog />
      </div>
    </GuideDialog>
  );
}

function PartnerFocus({ guideData, checklist, checklistStage, language, onToggleTask, supportTasks, translateText: t, focusRef, urgent, dialog, active = true }) {
  const headingId = useId();
  const today = useGuideActions();
  const actions = today?.actions || [];
  const labels = welcomeCopy[language] || welcomeCopy.en;
  const hasOtherChecks = supportStages.some(stage =>
    stage !== checklistStage && dailyTasks[stage].some(task => checklist[task.id] && !actions.some(entry => entry.taskId === task.id))
  );
  const earlier = earlierTasks.filter(task => checklist[task.id]);
  const { selected, remaining, completed, total, next } = checklistSummary(supportTasks, checklist, actions);
  const count = t('{done} of {total} completed').replace('{done}', completed).replace('{total}', total);
  const finished = total > 0 && completed === total;
  const panel = useRef(null);
  const listId = useId();
  const suggestionsId = useId();
  const moved = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [exploring, setExploring] = useState(false);
  const showSuggestions = !total || exploring;
  const preview = planPreview(selected, next);
  const visible = showAll ? selected : preview;
  const [expanded, setExpanded] = useState(() =>
    active && (total === 1 || next?.entry.priority) ? next?.task?.id : null
  );
  const openSuggestion = showSuggestions && remaining.some(task => task.id === expanded);
  const openChoice = visible.find(({ task, entry }) => (task?.id || actionKey(entry)) === expanded);
  const openTask = openSuggestion || openChoice ? expanded : null;

  // Follow an explicitly moved item. After removal, focus a checkmark, never
  // the next remove button. Background tab updates must not steal focus.
  useEffect(() => {
    if (!moved.current) return;
    const { selector, index } = moved.current;
    moved.current = null;
    const targets = panel.current.querySelectorAll(selector);
    const target = targets[Math.min(index, targets.length - 1)] || focusRef.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest' });
  }, [actions, focusRef, showAll]);

  function renderTask(item, index) {
    const { task, entry, checked } = item;
    const id = task?.id || actionKey(entry);
    return (
      <DailyTask key={id} task={task} entry={entry} language={language} t={t} urgent={urgent}
        lesson={sourceLesson(guideData, entry)} upNext={item === next}
        checked={checked} expanded={id === openTask}
        onExpand={() => setExpanded(id === openTask ? null : id)}
        onToggle={() => {
          // Do not unmount the focused row when its preview slot advances.
          if (entry && !showAll && total > preview.length && index === preview.length - 1 && item === next) {
            setShowAll(true);
          }
          if (task) onToggleTask(task.id);
          else today.setActionDone(entry, !checked);
        }}
        onPriority={() => {
          moved.current = { selector: '.guide-star', index: 0 };
          today.setPriority(entry, !entry.priority);
        }}
        onSelect={() => {
          if (entry) {
            moved.current = { selector: '.guide-chosen .guide-task-check', index };
            if (openTask === id) setExpanded(null);
            if (total <= preview.length + 1) setShowAll(false);
            if (total === 1) setExploring(false);
          } else {
            if (total >= planPreviewSize) setShowAll(true);
            setExploring(false);
            moved.current = { selector: '.guide-chosen .guide-how', index: selected.length };
          }
          today.setSelected(entry || { taskId: id }, !entry);
        }} />
    );
  }

  // Only enter the saved focus when the checklist opens, never on a check or stage change.
  useEffect(() => {
    if (!active) return;
    const chosen = panel.current.querySelector('.guide-chosen');
    const target = chosen?.querySelector('h4') || (!dialog && focusRef.current);
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
    const pane = chosen?.closest('.guide-dialog-body, [role="tabpanel"]');
    if (!pane) return;
    // Keep the count above the actions visible, even when the list needs scrolling.
    pane.scrollTop += panel.current.getBoundingClientRect().top - pane.getBoundingClientRect().top;
  }, [active, dialog, focusRef]);

  return (
    <section ref={panel} className="guide-focus" aria-labelledby={headingId} data-no-translate="true">
      <h3 id={headingId} hidden={dialog} ref={dialog ? null : focusRef} tabIndex={-1}>
        <CalendarCheck aria-hidden="true" />{t(selected.length || dialog ? 'Today’s checklist' : "Today's Partner Focus")}
      </h3>
      <div className="guide-plan-progress" ref={dialog ? focusRef : null} tabIndex={dialog ? -1 : undefined}>
        {total > 0 && <progress aria-labelledby={headingId} aria-valuetext={count} value={completed} max={total} />}
        <span role="status">{!total ? t('Choose an action to start your plan.') :
          finished ? t('You followed through on your plan today.') : count}</span>
      </div>
      {selected.length > 0 && (
        <section className="guide-chosen">
          <h4 tabIndex={-1}>{t('My actions today')} ({selected.length})</h4>
          {total > 1 && !actions[0]?.priority && !finished && <p className="guide-hint">{t('Star one action to keep it first.')}</p>}
          <ul id={listId} className="guide-day-tasks">{visible.map(renderTask)}</ul>
          {total > preview.length && (
            <button type="button" className="guide-show-actions" aria-expanded={showAll} aria-controls={listId}
              onClick={() => {
                moved.current = showAll ? { selector: '.guide-show-actions', index: 0 }
                  : { selector: '.guide-chosen .guide-task-check', index: selected.findIndex(item => !preview.includes(item)) };
                setShowAll(value => !value);
              }}>
              {showAll ? t('Show fewer') : t('Show all ({count})').replace('{count}', selected.length)}
              <ChevronDown size={18} aria-hidden="true" />
            </button>
          )}
        </section>
      )}
      {total > 0 && (
        <button type="button" className="guide-explore" aria-expanded={showSuggestions} aria-controls={suggestionsId}
          onClick={() => {
            setExploring(!exploring);
            if (openSuggestion) setExpanded(null);
          }}>
          {remaining.length ? t('Explore more actions ({count})').replace('{count}', remaining.length) : t('Suggested actions')}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
      <div id={suggestionsId} hidden={!showSuggestions}>
        {checklistStage && (
          <label className="guide-task-stage">
            {t(selected.length ? 'Suggested actions' : 'Suggestions for')}
            <GuideSelect display={labels[checklistStage][0]} value={checklistStage}
              onChange={event => {
                setExpanded(null);
                today.setStageOverride(event.target.value || null);
              }}>
              {supportStages.map(stage => <option key={stage} value={stage}>{labels[stage][0]}</option>)}
              {today.stageOverride && <option value="">{t('Follow the guide')}</option>}
            </GuideSelect>
          </label>
        )}
        {hasOtherChecks && <p className="guide-task-note">{t('Checks stay with each stage.')}</p>}
        <ul className="guide-day-tasks">
          {remaining.map((task, index) => renderTask({ task, checked: Boolean(checklist[task.id]) }, index))}
        </ul>
        {!remaining.length && <p className="guide-task-note">{t('All suggestions for this stage are in your plan.')}</p>}
      </div>
      {earlier.length > 0 && (
        <details className="guide-earlier">
          <summary>{t('Earlier today')} ({earlier.length})</summary>
          <ul>{earlier.map(task => <li key={task.id}>{t(task.label)}</li>)}</ul>
        </details>
      )}
      {today && (
        <>
          <label className="guide-remember">
            <input type="checkbox" checked={today.remember} onChange={event => today.setRemember(event.target.checked)} />
            <span>{t('Remember this checklist on this device until midnight')}
              <small>{t('Leave off on a shared device. Uncheck to remove the saved copy.')}</small>
            </span>
          </label>
          {today.problem && (
            <p className="guide-hint" role="status">{t(today.problem === 'clear'
              ? 'Could not remove the old copy. Clear site data on this device.'
              : 'Could not save on this device. You can still use the checklist here.')}</p>
          )}
        </>
      )}
      {today && !urgent && !openSuggestion && !openChoice?.task && <AskForHelp next={next?.entry} />}
    </section>
  );
}

const builders = {
  prenatal: {
    title: 'Prenatal Support Builder',
    Icon: NotebookPen,
    actions: [
      ['Plain-language explanation', BookOpen, 'Plain-language explanation'],
      ['Questions to ask', CircleHelp, 'Quick check'],
      ['Support actions', HandHeart, 'Partner support actions']
    ],
    button: 'Get Support Pack'
  },
  labor: {
    title: 'Labor Coaching Pack',
    Icon: MessagesSquare,
    actions: [
      ['Affirmations', Heart, 'Affirmations'],
      ['Hands-on support', HeartHandshake, 'Hands-On Support'],
      ['Real-time scripts', MessageCircle, 'Real-Time Scripts'],
      ['Advocacy prompts', ShieldCheck, 'Advocacy Prompts']
    ],
    button: 'Get Instant Coach Pack'
  },
  after: {
    title: 'Postpartum Meal Builder',
    Icon: Utensils,
    actions: [
      ['Iron + protein', Utensils, 'iron'],
      ['Hydration support', Droplets, 'hydration'],
      ['Low-effort prep', HandHeart, 'low-effort']
    ],
    button: 'Get Instant Meal Pack'
  }
};

function StageSupportBuilder({ activeStage, onLaborAction, onMealAction, onOpenRecoveryPlanner, onPrenatalAction, translateText: t, dismiss }) {
  const after = activeStage === 'postpartum' || activeStage === 'homeSetup';
  const variant = after ? 'after' : activeStage === 'labor' ? 'labor' : 'prenatal';
  const { title, Icon, actions, button } = builders[variant];
  const open = { prenatal: onPrenatalAction, labor: onLaborAction, after: onMealAction }[variant];

  return (
    <details className="guide-builder guide-more">
      <summary><Icon aria-hidden="true" />{t(title)}<ChevronDown aria-hidden="true" /></summary>
      {actions.map(([label, RowIcon, focus]) => (
        <button key={label} type="button" aria-haspopup="dialog" onClick={openFromButton(() => open(focus))}>
          <RowIcon aria-hidden="true" />{t(label)}<ChevronRight aria-hidden="true" />
        </button>
      ))}
      <button type="button" className="guide-pack-link" aria-haspopup="dialog" onClick={openFromButton(() => open())}>
        <Package size={21} aria-hidden="true" />{t(button)}
      </button>
      {after && (
        <button type="button" onClick={() => { dismiss?.(); onOpenRecoveryPlanner(); }}>
          <House aria-hidden="true" />
          <span>{t('Recovery Home Planner')}<small>{t('Room-by-room support checklist')}</small></span>
          <ChevronRight aria-hidden="true" />
        </button>
      )}
    </details>
  );
}

function QuickTools(props) {
  const { phrase, onPartnerTips, translateText: t } = props;
  const [showChecklist, setShowChecklist] = useState(false);
  const focusRef = useRef(null);
  const checklistId = useId();
  const today = useGuideActions();
  const { completed, total } = checklistSummary(props.supportTasks, props.checklist, today?.actions);
  const { copy, copied, id, feedback } = usePhraseCopy(phrase, t);

  return (
    <>
      <section className="guide-quick">
        <h3>{t('Quick Tools')}</h3>
        <div>
          <button type="button" onClick={copy} aria-describedby={id}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {t('Copy a phrase')}
          </button>
          <button type="button" aria-expanded={showChecklist} aria-controls={checklistId} onClick={() => setShowChecklist(!showChecklist)}>
            <span className="guide-quick-count">
              <ClipboardList aria-hidden="true" />
              {total > 0 && <span>{completed} {welcomeCopy[props.language].of} {total}</span>}
            </span>
            {t('Today’s checklist')}
          </button>
          <button type="button" aria-haspopup="dialog" onClick={openFromButton(onPartnerTips)}>
            <Heart aria-hidden="true" />{t('Partner Tips')}
          </button>
        </div>
        {feedback}
      </section>
      <div hidden={!showChecklist} id={checklistId}>
        <PartnerFocus key={String(showChecklist)} {...props} active={showChecklist} focusRef={focusRef} />
      </div>
    </>
  );
}

const planIcons = { meaning: BookOpen, say: MessageCircle, ask: CircleHelp, help: HandHeart };

function SupportToolsContent(props) {
  const { guideStep, cards, language, translateText: t } = props;
  const item = cards[guideStep].card;
  const { phrase, sections } = lessonSupport(item, language, t);
  const [plan, setPlan] = useState(null);

  return (
    <>
      <div className="guide-tools">
        <section className="guide-builder guide-context">
          <p>{t('Support for this moment')}</p>
          <h3>{t(item.title)}</h3>
          {(item.isEmergency || item.redFlag) && <CareTeamWarning support item={item} isTerm={Boolean(item.term)} translateText={t} />}
          {sections.map(section => {
            const Icon = planIcons[section.kind];
            return (
              <button key={section.name} type="button" aria-haspopup="dialog" onClick={openFromButton(() => setPlan(section.name))}>
                <Icon aria-hidden="true" />{t(section.name)}<ChevronRight aria-hidden="true" />
              </button>
            );
          })}
          <button type="button" className="guide-primary" aria-haspopup="dialog" onClick={openFromButton(() => setPlan('all'))}>
            <ClipboardList size={20} aria-hidden="true" />{t('View support plan')}
          </button>
        </section>
        <QuickTools {...props} phrase={phrase} urgent={item.isEmergency || item.redFlag} />
        <StageSupportBuilder {...props} />
      </div>
      {plan && (
        <GuideSupportPlan
          item={item}
          sections={sections}
          selected={sections.find(section => section.name === plan)}
          translateText={t}
          onClose={() => setPlan(null)}
        />
      )}
    </>
  );
}

const modes = [
  { id: 'guide', title: 'Guide', Icon: BookOpen },
  { id: 'support', title: 'Support Tools', Icon: Wrench }
];

export function MainGuideDesktopPane({ mode, onModeChange, ...props }) {
  const { translateText: t } = props;
  const prefix = useId();
  const switchTab = event => {
    const tabs = event.currentTarget.querySelectorAll('[role="tab"]');
    const next = { ArrowLeft: mode === 'guide' ? 1 : 0, ArrowRight: mode === 'guide' ? 1 : 0, Home: 0, End: 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    onModeChange(modes[next].id);
  };

  return (
    <aside className="guide-rail" aria-label={t('Guide side panel')}>
      <div role="tablist" aria-label={t('Guide side panel')} onKeyDown={switchTab}>
        {modes.map(({ id, title, Icon }) => (
          <button
            type="button"
            key={id}
            id={prefix + id}
            role="tab"
            aria-controls={prefix + id + '-pane'}
            aria-selected={mode === id}
            tabIndex={mode === id ? 0 : -1}
            onClick={() => onModeChange(id)}
          >
            <Icon aria-hidden="true" />{t(title)}
          </button>
        ))}
      </div>
      <div id={prefix + 'guide-pane'} role="tabpanel" aria-labelledby={prefix + 'guide'} hidden={mode !== 'guide'}>
        <GuideOutline key={props.activeStage} {...props} />
      </div>
      <div id={prefix + 'support-pane'} role="tabpanel" aria-labelledby={prefix + 'support'} hidden={mode !== 'support'}>
        <SupportToolsContent key={props.cards[props.guideStep].id + props.language} {...props} />
      </div>
    </aside>
  );
}

export function MainGuideMobileSupportTools(props) {
  const { translateText: t } = props;
  return (
    <div className="guide-compact">
      <MainGuideMobilePathNav translateText={t}>
        {dismiss => <GuideOutline {...props} dismiss={dismiss} />}
      </MainGuideMobilePathNav>
      <GuideSheet icon={Wrench} label={t('Support Tools')} title={t('Support Tools')} closeLabel={t('Close support tools')}>
        {dismiss => <SupportToolsContent {...props} dismiss={dismiss} />}
      </GuideSheet>
    </div>
  );
}
