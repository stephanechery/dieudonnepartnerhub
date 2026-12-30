import React, { useEffect, useId, useRef, useState } from 'react';
import { Bookmark, Check, ChevronDown, Copy, Star, X } from 'lucide-react';
import { AskForHelp, useGuideActions } from './GuideActions';
import { ConversationLanguage } from './GuideDialog';
import { CareTeamWarning } from './GuideSupportPlan';
import { dailyGuidance } from './dailyGuidance';

// Both the lesson phrase and an individual suggestion need an honest fallback
// when clipboard permissions are unavailable. Never copy on open or on pin.
export function usePhraseCopy(phrase, t, language) {
  const [state, setState] = useState('idle');
  const field = useRef(null);
  const id = useId();

  useEffect(() => {
    if (state === 'manual') {
      field.current?.focus();
      field.current?.select();
    }
    if (state === 'copied') {
      const timer = setTimeout(() => setState('idle'), 2500);
      return () => clearTimeout(timer);
    }
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(phrase);
      setState('copied');
    } catch {
      setState('manual');
    }
  };
  const feedback = (
    <>
      <p role="status" id={id}>
        {state === 'copied' && t('Phrase copied')}
        {state === 'manual' && t('Select the phrase and copy it manually.')}
      </p>
      {state === 'manual' && (
        <textarea readOnly lang={language} rows={3} ref={field} value={phrase} aria-describedby={id} aria-label={t('Copy a phrase')} />
      )}
    </>
  );
  return { id, copy, copied: state === 'copied', feedback };
}

function TaskPhrase({ phrase, language, label, secondary = false, t }) {
  const { id, copy, copied, feedback } = usePhraseCopy(phrase, t, language);
  const action = t('Copy phrase') + ': ' + label;
  return (
    <>
      <div className="guide-say-line">
        {secondary ? <strong lang={language}>{label}</strong> : <strong>{t('What to say')}</strong>}
        <button type="button" aria-label={action} title={action} aria-describedby={id} onClick={copy}>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </button>
      </div>
      <blockquote lang={language}><q>{phrase}</q></blockquote>
      {feedback}
    </>
  );
}

function TaskGuidance({ guidance, language, taskId, urgent, t }) {
  const guide = useGuideActions();
  const second = guide?.second;
  const translated = dailyGuidance[second]?.[taskId]?.say;
  const languageLabel = code => guide?.options?.find(option => option.code === code)?.label || code;
  return (
    <>
      <strong>{t('How to help')}</strong>
      <p>{guidance.how}</p>
      <TaskPhrase phrase={guidance.say} language={language} label={languageLabel(language)} t={t} />
      {guide?.options && (
        <div className="guide-conversation guide-day-language">
          <ConversationLanguage guide={guide} t={t} />
        </div>
      )}
      <div aria-live="polite">
        {translated && <TaskPhrase key={second} phrase={translated} language={second} label={languageLabel(second)} secondary t={t} />}
      </div>
      {!urgent && <AskForHelp taskId={taskId} />}
    </>
  );
}

function LessonGuidance({ lesson, t }) {
  const explanation = t(lesson.clinicalInfo);
  return (
    <div className="guide-source">
      <strong>{t(lesson.title)}</strong>
      <p lang={explanation === lesson.clinicalInfo ? 'en' : undefined}>{explanation}</p>
      <CareTeamWarning item={lesson} translateText={t} />
    </div>
  );
}

function TaskCheck({ checked, onToggle, label, t, nextId, children }) {
  return (
    <button type="button" className="guide-task-check" onClick={onToggle} aria-pressed={checked}
      aria-label={t('Completed') + ': ' + label} aria-describedby={nextId}>
      <span className="guide-check-icon"><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
      {children}
    </button>
  );
}

export default function DailyTask({ task, entry, lesson, upNext, language, checked, expanded, onExpand, onToggle, onSelect, onPriority, urgent, t }) {
  const today = useGuideActions();
  const guidance = task && dailyGuidance[language]?.[task.id];
  const label = t(task?.label || entry.action);
  const detailId = useId();
  const nextId = upNext ? detailId + '-next' : undefined;
  const disclosure = lesson ? t('View guide explanation') : guidance && t('Show me how');
  const name = (
    <span className="guide-task-name">
      {upNext && <small id={nextId}>{t('Up next')}</small>}
      {label}
    </span>
  );

  return (
    <li className="guide-day-task">
      <div className="guide-day-row">
        <TaskCheck checked={checked} onToggle={onToggle} label={label} t={t} nextId={nextId}>
          {!disclosure && name}
        </TaskCheck>
        {disclosure && (
          <button type="button" className="guide-how" aria-expanded={expanded}
            aria-controls={detailId} aria-label={disclosure + ': ' + label} aria-describedby={nextId} title={disclosure} onClick={onExpand}>
            {name}
            <ChevronDown aria-hidden="true" size={19} />
          </button>
        )}
        {entry && (
          <div className="guide-action-controls">
            <button type="button" className="guide-star" aria-label={t('Priority') + ': ' + label}
              title={t('Priority')} aria-pressed={Boolean(entry.priority)} onClick={onPriority}>
              <Star size={20} fill={entry.priority ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
            <button type="button" className="guide-remove" aria-label={t('Remove from my actions') + ': ' + label}
              title={t('Remove from my actions')} onClick={onSelect}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {disclosure && (
        <div className="guide-day-detail" id={detailId} hidden={!expanded}>
          {expanded && (lesson ? <LessonGuidance lesson={lesson} t={t} /> :
            <TaskGuidance key={language} language={language} guidance={guidance} taskId={task.id} urgent={urgent || !today} t={t} />)}
        </div>
      )}
      {today && !entry && expanded && (
        <button type="button" className="guide-task-pin" onClick={onSelect}>
          <Bookmark size={17} aria-hidden="true" />{t('Add to my actions')}
        </button>
      )}
    </li>
  );
}
