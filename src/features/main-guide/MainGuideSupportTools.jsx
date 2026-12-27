import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Activity, Baby, BookOpen, BookText, CalendarCheck, Check, ChevronDown, Copy,
  ChevronRight, CircleHelp, ClipboardList, Droplets, HandHeart, Heart, HeartHandshake,
  House, MessageCircle, MessagesSquare, NotebookPen, Package, ShieldCheck, Utensils, Wrench
} from 'lucide-react';
import { openFromButton } from './GuideDialog';
import GuideSupportPlan, { CareTeamWarning } from './GuideSupportPlan';
import { lessonSupport } from './lessonSupport';
import MainGuideMobilePathNav, { GuideSheet } from './MainGuideMobilePathNav';

const stages = {
  prenatal: Heart,
  labor: Activity,
  postpartum: Baby,
  homeSetup: House,
  keyterms: BookText,
  dashboard: ClipboardList
};

function GuideOutline({ activeStage, cards, guideData, guideStep, onSelectCard, onSelectStage, translateText: t, dismiss }) {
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
      if (row.top < pane.top || row.bottom > pane.bottom) {
        panel.scrollTop += row.top - pane.top - (pane.height - row.height) / 2;
      }
    };
    const observer = new ResizeObserver(reveal);
    observer.observe(panel);
    reveal();
    return () => observer.disconnect();
  }, [guideStep, collapsed]);

  return (
    <nav aria-label={t('Explore main guide')} className="guide-outline">
      {Object.entries(stages).map(([key, Icon]) => {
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

function PartnerFocus({ checklist, onToggleTask, supportTasks, translateText: t, focusRef }) {
  const headingId = useId();
  const completed = supportTasks.filter(task => checklist[task.id]).length;
  return (
    <section className="guide-focus" aria-labelledby={headingId}>
      <h3 id={headingId} ref={focusRef} tabIndex={-1}>
        <CalendarCheck aria-hidden="true" />{t("Today's Partner Focus")}
      </h3>
      <div>
        <progress aria-labelledby={headingId} value={completed} max={supportTasks.length} />
        <span role="status">{completed} {t('of')} {supportTasks.length}</span>
      </div>
      {supportTasks.map(task => (
        <button
          type="button"
          key={task.id}
          aria-pressed={Boolean(checklist[task.id])}
          onClick={() => onToggleTask(task.id)}
        >
          <span><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
          {t(task.label)}
        </button>
      ))}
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
  const [copyState, setCopyState] = useState('idle');
  const focusRef = useRef(null);
  const copyRef = useRef(null);
  const checklistId = useId();
  const messageId = useId();

  useEffect(() => {
    if (showChecklist) focusRef.current.focus();
  }, [showChecklist]);

  useEffect(() => {
    if (copyState === 'manual') {
      copyRef.current.focus();
      copyRef.current.select();
    }
  }, [copyState]);

  const copyPhrase = async () => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopyState('copied');
    } catch {
      setCopyState('manual');
    }
  };

  return (
    <>
      <section className="guide-quick">
        <h3>{t('Quick Tools')}</h3>
        <div>
          <button type="button" onClick={copyPhrase} aria-describedby={messageId}>
            {copyState === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {t('Copy a phrase')}
          </button>
          <button type="button" aria-expanded={showChecklist} aria-controls={checklistId} onClick={() => setShowChecklist(!showChecklist)}>
            <ClipboardList aria-hidden="true" />{t('Today’s checklist')}
          </button>
          <button type="button" aria-haspopup="dialog" onClick={openFromButton(onPartnerTips)}>
            <Heart aria-hidden="true" />{t('Partner Tips')}
          </button>
        </div>
        <p role="status" id={messageId}>
          {copyState === 'copied' && t('Phrase copied')}
          {copyState === 'manual' && t('Select the phrase and copy it manually.')}
        </p>
        {copyState === 'manual' && (
          <textarea readOnly rows={4} ref={copyRef} aria-label={t('Copy a phrase')} aria-describedby={messageId} value={phrase} />
        )}
      </section>
      <div hidden={!showChecklist} id={checklistId}>
        <PartnerFocus {...props} focusRef={focusRef} />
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
          {item.isEmergency && <CareTeamWarning support item={item} translateText={t} />}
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
        <QuickTools {...props} phrase={phrase} />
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
