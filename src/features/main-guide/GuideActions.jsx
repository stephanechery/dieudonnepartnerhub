import React, { createContext, useContext, useId, useState } from 'react';
import { Bookmark, BookmarkCheck, MessageSquarePlus } from 'lucide-react';
import { suggestedRequestId } from './helpRequests';
import HelpRequest from './HelpRequest';

const ActionContext = createContext(null);
export const useGuideActions = () => useContext(ActionContext);

// Host the editor outside the compact sheet. Rotating a phone or switching
// the pane layout must not discard an unsent edit.
export function GuideActions({ children, ...actions }) {
  const [request, setRequest] = useState(null);
  return (
    <ActionContext.Provider value={{ ...actions, openRequest: setRequest }}>
      {children}
      {request && (
        <HelpRequest initialId={request} language={actions.language}
          translateText={actions.translateText} onClose={() => setRequest(null)} />
      )}
    </ActionContext.Provider>
  );
}

export function AskForHelp({ title }) {
  const { focus, openRequest, translateText: t } = useGuideActions();
  const action = !title || title === focus?.title ? focus?.action : null;
  return (
    <button type="button" className="guide-request-link" aria-haspopup="dialog" onClick={event => {
      event.currentTarget.focus({ preventScroll: true });
      openRequest(suggestedRequestId(title || focus?.title, action));
    }}>
      <MessageSquarePlus size={19} aria-hidden="true" />{t('Ask someone for help')}
    </button>
  );
}

// A clinical warning or a request to seek help is never a task for later.
// Use an existing preparation step on urgent cards, outside the urgent list.
const preparation = 'Keep phone chargers and documents ready';
const watchPoints = new Set([
  'Watch for sudden limb swelling', 'Identify severe headaches', 'Monitor for large clots',
  'Note any foul odors', 'Watch for red breast streaks', 'Watch for heavy bleeding or odor'
]);

export function LessonActions({ item, translateText: t, ordered = false }) {
  const today = useGuideActions();
  const hint = useId();
  const List = ordered ? 'ol' : 'ul';
  const tasks = item.term ? item.partnerTips : item.checklist;
  const focus = today?.focus;
  const choose = action => {
    const selected = focus?.action === action && focus.title === item.title;
    return (
      <button type="button" className="guide-pin" aria-pressed={selected} aria-describedby={hint}
        onClick={() => today.setFocus(selected ? null : { title: item.title, action, done: false })}>
        <span>{t(action)}</span>
        {selected ? <BookmarkCheck size={21} aria-hidden="true" /> : <Bookmark size={20} aria-hidden="true" />}
      </button>
    );
  };
  const canChoose = today && !item.term;
  const hasFocus = focus && focus.title === item.title;
  const status = hasFocus ? 'Added to today’s checklist. Select again to remove.'
    : focus ? 'Choose one to replace your focus for today.' : 'Choose one for today’s checklist.';
  return (
    <>
      {canChoose && !item.isEmergency && <p className="guide-hint" id={hint} role="status">{t(status)}</p>}
      <List className={canChoose && !item.isEmergency ? 'guide-choices' : undefined}>
        {tasks.map(action => {
          const value = t(action);
          return (
            <li key={action} lang={value === action ? 'en' : undefined}>
              {canChoose && !item.isEmergency && !watchPoints.has(action) ? choose(action) : value}
            </li>
          );
        })}
      </List>
      {canChoose && item.isEmergency && (
        <div className="guide-prepare">
          <p className="guide-hint" id={hint} role="status">{t('For preparation only')} · {t(status)}</p>
          {choose(preparation)}
        </div>
      )}
    </>
  );
}
