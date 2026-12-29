import React, { createContext, useContext, useId, useState } from 'react';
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
  return (
    <ActionContext.Provider value={{ ...actions, openRequest: setRequest, checklistDialog, setChecklistDialog }}>
      {children}
      {request && (
        <HelpRequest initialId={request} language={actions.language} options={actions.options}
          translateText={actions.translateText} onClose={() => setRequest(null)} />
      )}
    </ActionContext.Provider>
  );
}

export function AskForHelp({ title, taskId }) {
  const { focus, openRequest, translateText: t } = useGuideActions();
  const action = !title || title === focus?.title ? focus?.action : null;
  return (
    <button type="button" className="guide-request-link" aria-haspopup="dialog" onClick={event => {
      event.currentTarget.focus({ preventScroll: true });
      openRequest(suggestedRequestId(title || focus?.title, action, taskId || (!title && focus?.taskId)));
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
  const focus = today?.focus;
  const title = item.isEmergency ? null : item.title;
  const choose = action => {
    const selected = focus?.action === action && focus.title === title;
    return (
      <>
        <button type="button" className="guide-pin" aria-pressed={selected} aria-describedby={hint}
          onClick={() => today.setFocus(selected ? null : { title, action, done: false })}>
          <span>{t(action)}</span>
          {selected ? <BookmarkCheck size={21} aria-hidden="true" /> : <Bookmark size={20} aria-hidden="true" />}
        </button>
        {selected && (
          <button type="button" className="guide-open-checklist" aria-haspopup="dialog" onClick={event => {
            const trigger = event.currentTarget;
            trigger.focus({ preventScroll: true });
            today.setChecklistDialog({ urgent: item.isEmergency, fallback: trigger.previousElementSibling });
          }}>
            <ClipboardList size={18} aria-hidden="true" />{t('View my checklist')}
          </button>
        )}
      </>
    );
  };
  const canChoose = today && !item.term;
  const hasFocus = focus && focus.title === title;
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
              {canChoose && canChooseAction(item, action) ? choose(action) : value}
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
