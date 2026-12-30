import React, { useEffect, useId, useRef, useState } from 'react';
import { Copy, MessageSquare, Pencil } from 'lucide-react';
import GuideDialog, { GuideSelect } from './GuideDialog';
import { helpRequests, requestMessage } from './helpRequests';

const times = { today: 'Today', tomorrow: 'Tomorrow', week: 'This week' };

// Do not put the draft in a page URL, storage, translation queue or analytics.
// A recipient-free SMS handoff is available only after reviewing the message.
export default function HelpRequest({ initialId, language, options, translateText: t, onClose, fallbackFocus }) {
  const [messageLanguage, setMessageLanguage] = useState(language);
  const [request, setRequest] = useState(initialId);
  const [timing, setTiming] = useState('today');
  const [confirming, setConfirming] = useState(false);
  const keep = useRef(null);
  const [drafts, setDrafts] = useState({});
  const [preview, setPreview] = useState(false);
  const [copy, setCopy] = useState('');
  const review = useRef(null);
  const editor = useRef(null);
  const returning = useRef(false);
  const help = useId();
  const template = helpRequests.find(entry => entry.id === request);
  // Change templates, never machine-translate a person's edits.
  const key = request + ':' + messageLanguage + ':' + timing;
  const suggestion = requestMessage(request, messageLanguage, timing);
  const draft = drafts[key] ?? suggestion;
  const message = draft.trim();
  const valid = Boolean(message) && !/[\uD800-\uDFFF]/u.test(message);

  useEffect(() => {
    if (confirming) keep.current.focus();
    else if (preview) review.current.focus();
    else if (returning.current) editor.current.focus();
  }, [confirming, preview]);

  function edit(value) {
    const next = { ...drafts };
    if (value === suggestion) delete next[key];
    else next[key] = value;
    setDrafts(next);
  }

  function keepEditing() {
    // A different variant may hold the only unfinished edit.
    if (drafts[key] === undefined) {
      const [task, locale, time] = Object.keys(drafts).at(-1).split(':');
      setRequest(task);
      setMessageLanguage(locale);
      setTiming(time);
    }
    returning.current = true;
    setCopy('');
    setPreview(false);
    setConfirming(false);
  }

  function requestClose() {
    if (confirming) keepEditing();
    else if (Object.keys(drafts).length) setConfirming(true);
    else onClose();
  }

  useEffect(() => {
    if (copy === 'manual' && review.current) {
      review.current.focus();
      review.current.select();
    }
  }, [copy]);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopy('copied');
    } catch {
      setCopy('manual');
    }
  };

  return (
    <GuideDialog className="guide-result" title={t(confirming ? 'Discard your edits?' : 'Ask someone for help')}
      closeLabel={t(confirming ? 'Keep editing' : 'Close')} onClose={requestClose} fallbackFocus={fallbackFocus}>
      <div className="guide-request" data-no-translate="true">
        {confirming ? (
          <>
            <p id={help}>{t('Discarding clears all edits to this request.')}</p>
            <div>
              <button type="button" ref={keep} className="guide-primary" aria-describedby={help} onClick={keepEditing}>
                {t('Keep editing')}
              </button>
              <button type="button" onClick={onClose}>{t('Discard')}</button>
            </div>
          </>
        ) : !preview ? (
          <>
            <label>{t('Choose a task')}
              <GuideSelect display={template.label[language]} value={request} onChange={event => setRequest(event.target.value)}>
                {helpRequests.map(({ id, label }) => <option key={id} value={id}>{label[language]}</option>)}
              </GuideSelect>
            </label>
            <div className="guide-request-options">
              <label>{t('When')}
                <GuideSelect display={t(times[timing])} value={timing} onChange={event => setTiming(event.target.value)}>
                  {Object.entries(times).map(([id, name]) => <option key={id} value={id}>{t(name)}</option>)}
                </GuideSelect>
              </label>
              <label>{t('Message language')}
                <GuideSelect display={options.find(option => option.code === messageLanguage).label}
                  value={messageLanguage} onChange={event => setMessageLanguage(event.target.value)}>
                  {options.map(({ code, label }) => <option key={code} value={code} lang={code}>{label}</option>)}
                </GuideSelect>
              </label>
            </div>
            <label>{t('Your message')}
              <textarea ref={editor} rows={5} maxLength={480} autoComplete="off" spellCheck={false}
                lang={messageLanguage} value={draft} aria-describedby={help}
                onChange={event => edit(event.target.value)} />
            </label>
            <p className="guide-hint" id={help}>{t('Each task, time and language has its own draft. Leave out private details.')}</p>
            <button className="guide-primary" type="button" disabled={!valid} onClick={() => setPreview(true)}>
              {t('Preview message')}
            </button>
          </>
        ) : (
          <>
            <label>{t('Message preview')}
              <textarea ref={review} lang={messageLanguage} readOnly rows={5} value={message} aria-describedby={help} />
            </label>
            <p className="guide-hint" id={help}>{t('Nothing has been sent. Choose who receives it in your messaging app.')}</p>
            <a className="guide-primary" href={'sms:?&body=' + encodeURIComponent(message)}>
              <MessageSquare size={19} aria-hidden="true" />{t('Open Messages')}
            </a>
            <div>
              <button type="button" onClick={() => { returning.current = true; setCopy(''); setPreview(false); }}>
                <Pencil size={18} aria-hidden="true" />{t('Edit message')}
              </button>
              <button type="button" onClick={copyMessage}>
                <Copy size={18} aria-hidden="true" />{t('Copy message')}
              </button>
            </div>
            <p className="guide-hint" role="status">{copy && t(copy === 'copied' ? 'Message copied' : 'Select the message and copy it manually.')}</p>
          </>
        )}
      </div>
    </GuideDialog>
  );
}
