import React, { useEffect, useId, useRef, useState } from 'react';
import { Bookmark, Check, ChevronDown, Copy } from 'lucide-react';
import { AskForHelp, useGuideActions } from './GuideActions';
import { dailyGuidance } from './dailyGuidance';

// Both the lesson phrase and an individual suggestion need an honest fallback
// when clipboard permissions are unavailable. Never copy on open or on pin.
export function usePhraseCopy(phrase, t) {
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
        <textarea readOnly rows={3} ref={field} value={phrase} aria-describedby={id} aria-label={t('Copy a phrase')} />
      )}
    </>
  );
  return { id, copy, copied: state === 'copied', feedback };
}

function TaskGuidance({ guidance, taskId, urgent, t }) {
  const { id, copy, copied, feedback } = usePhraseCopy(guidance.say, t);
  return (
    <>
      <strong>{t('How to help')}</strong>
      <p>{guidance.how}</p>
      <div className="guide-say-line">
        <strong>{t('What to say')}</strong>
        <button type="button" aria-label={t('Copy phrase')} title={t('Copy phrase')} aria-describedby={id} onClick={copy}>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </button>
      </div>
      <blockquote><q>{guidance.say}</q></blockquote>
      {feedback}
      {!urgent && <AskForHelp taskId={taskId} />}
    </>
  );
}

export default function DailyTask({ task, language, checked, pinned, expanded, onExpand, onToggle, onFocus, urgent, t }) {
  const today = useGuideActions();
  const guidance = dailyGuidance[language]?.[task.id];
  const label = t(task.label);
  const detailId = useId();
  const trigger = useRef(null);
  const moving = useRef(false);

  useEffect(() => {
    if (moving.current) {
      moving.current = false;
      trigger.current.focus({ preventScroll: true });
      trigger.current.scrollIntoView({ block: 'nearest' });
    }
  }, [pinned]);

  return (
    <li className={'guide-day-task' + (pinned ? ' guide-chosen' : '')}>
      {pinned && <h4>{t('My focus today')}</h4>}
      <div className="guide-day-row">
        <button type="button" onClick={onToggle} aria-pressed={checked}>
          <span><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
          {label}
        </button>
        {guidance && (
          <button type="button" className="guide-how" ref={trigger} aria-expanded={expanded}
            aria-controls={detailId} aria-label={t('Show me how') + ': ' + label} title={t('Show me how')} onClick={onExpand}>
            <ChevronDown aria-hidden="true" size={19} />
          </button>
        )}
      </div>
      {guidance && (
        <div className="guide-day-detail" id={detailId} hidden={!expanded}>
          {expanded && <TaskGuidance key={language} guidance={guidance} taskId={task.id} urgent={urgent || !today} t={t} />}
        </div>
      )}
      {today && (pinned || expanded) && (
        <button type="button" className="guide-task-pin" onClick={() => {
          moving.current = true;
          onFocus();
        }}>
          {!pinned && <Bookmark size={17} aria-hidden="true" />}
          {t(pinned ? 'Remove focus' : today.focus ? 'Replace my focus' : 'Make this my focus')}
        </button>
      )}
    </li>
  );
}
