import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { Bookmark, BookmarkCheck, ClipboardList, MessageSquarePlus } from 'lucide-react';
import { canChooseAction, preparation } from './guideDay';
import { suggestedRequestId } from './helpRequests';
import HelpRequest from './HelpRequest';

const ActionContext = createContext(null);
export const useGuideActions = () => useContext(ActionContext);

// Host the editor outside the compact sheet. Rotating a phone or switching
// the pane layout must not discard an unsent edit.
export function GuideActions({ children, ...actions }) {
  const [request, setRequest] = useState(null);
  const [checklistDialog, setChecklistDialog] = useState(null);
  const home = checklistDialog?.home;
  const stale = home && (home.until !== actions.until || home.revision !== actions.planRevision ||
    (!actions.remember && !actions.actions.length));
  // Drop the old expanded panel immediately, without dismissing an unsent edit.
  useEffect(() => {
    if (stale) setChecklistDialog(null);
  }, [stale]);
  return (
    <ActionContext.Provider value={{ ...actions, openRequest: setRequest, checklistDialog: stale ? null : checklistDialog, setChecklistDialog }}>
      {children}
      {request && (
        <HelpRequest initialId={request} language={actions.language} options={actions.options}
          fallbackFocus={checklistDialog?.fallback} translateText={actions.translateText} onClose={() => setRequest(null)} />
      )}
    </ActionContext.Provider>
  );
}

export function AskForHelp({ title, taskId, next }) {
  const { actions = [], openRequest, translateText: t } = useGuideActions();
  const focus = title ? actions.find(entry => entry.title === title) : next;
  return (
    <button type="button" className="guide-request-link" aria-haspopup="dialog" onClick={event => {
      event.currentTarget.focus({ preventScroll: true });
      openRequest(suggestedRequestId(title || focus?.title, focus?.action, taskId || (!title && focus?.taskId)));
    }}>
      <MessageSquarePlus size={19} aria-hidden="true" />{t('Ask someone for help')}
    </button>
  );
}

export function LessonActions({ item, translateText: t, ordered = false }) {
  const today = useGuideActions();
  const hint = useId();
  const List = ordered ? 'ol' : 'ul';
  const tasks = item.term ? item.partnerTips : item.checklist;
  const list = useRef(null);
  const actions = today?.actions || [];
  const canChoose = today && !item.term;
  const title = item.isEmergency ? null : item.title;
  const choose = action => {
    const selected = actions.some(entry => entry.action === action);
    return (
      <button type="button" className="guide-pin" aria-pressed={selected} aria-describedby={hint}
        onClick={() => today.setSelected({ title, action, done: false }, !selected)}>
        <span>{t(action)}</span>
        {selected ? <BookmarkCheck size={21} aria-hidden="true" /> : <Bookmark size={20} aria-hidden="true" />}
      </button>
    );
  };
  const instructions = canChoose && (
    <p className="guide-hint" id={hint}>
      {item.isEmergency && t('For preparation only') + ' · '}
      {t('Choose actions for today’s checklist. Select again to remove.')}
    </p>
  );
  return (
    <>
      {!item.isEmergency && instructions}
      <List ref={item.isEmergency ? null : list} className={canChoose && !item.isEmergency ? 'guide-choices' : undefined}>
        {tasks.map(action => {
          const value = t(action);
          return (
            <li key={action} lang={value === action ? 'en' : undefined}>
              {canChoose && canChooseAction(item, action) ? choose(action) : value}
            </li>
          );
        })}
      </List>
      {canChoose && item.isEmergency && (
        <div ref={list} className="guide-prepare">
          {instructions}
          {choose(preparation)}
        </div>
      )}
      {canChoose && (
        <>
          <span className="sr-only" role="status">{t('On your checklist: {count}').replace('{count}', actions.length)}</span>
          {actions.length > 0 && (
            <button type="button" className="guide-open-checklist" aria-haspopup="dialog" onClick={event => {
              event.currentTarget.focus({ preventScroll: true });
              const fallback = list.current.querySelector('.guide-pin[aria-pressed="true"]') || list.current.querySelector('.guide-pin');
              today.setChecklistDialog({ urgent: item.isEmergency, fallback });
            }}>
              <ClipboardList size={18} aria-hidden="true" />{t('View my checklist')} ({actions.length})
            </button>
          )}
        </>
      )}
    </>
  );
}
