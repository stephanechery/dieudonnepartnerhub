import React, { useRef, useState } from 'react';
import { ClipboardList, Languages, ShieldAlert } from 'lucide-react';
import GuideDialog, { GuideSelect } from './GuideDialog';
import { generalWarning } from './glossary/en';
import { lessonSupport, lessonTerms } from './lessonSupport';
import { AskForHelp, LessonActions, useGuideActions } from './GuideActions';

export function CareTeamWarning({ item, isTerm, support = false, translateText: t }) {
  // Reuse the already translated, topic-specific alert in urgent support
  // views. The source lesson and the full glossary keep their own wording.
  const alert = support && item.isEmergency && lessonTerms(item.title).find(term => term.redFlag);
  const message = isTerm
    ? item.redFlag || generalWarning
    : alert?.redFlag || 'Call promptly for severe pain, bleeding, fluid leakage, fainting, or a concern that feels urgent.';
  const translated = t(message);
  return (
    <section className="guide-warning" data-urgent={Boolean(item.isEmergency)}>
      <ShieldAlert aria-hidden="true" />
      <div>
        <h4>{t('When to contact the care team')}</h4>
        <p lang={translated === message ? 'en' : undefined}>{translated}</p>
      </div>
    </section>
  );
}

function Conversation({ item, kind, text, translateText: t }) {
  const guide = useGuideActions();
  const [second, setSecond] = useState('');
  if (!guide || kind === 'meaning') return <p>{text}</p>;
  const { options, language, translator } = guide;
  const translated = second && lessonSupport(item, second, translator(second))
    .sections.find(section => section.kind === kind)?.text;
  return (
    <div className="guide-conversation">
      <p lang={language}>{text}</p>
      <label>
        <Languages aria-hidden="true" size={19} />
        {t('Also show in')}
        <GuideSelect display={options.find(option => option.code === second)?.label || t('One language')}
          value={second} onChange={event => setSecond(event.target.value)}>
          <option value="">{t('One language')}</option>
          {options.filter(option => option.code !== language).map(({ code, label }) => (
            <option key={code} lang={code} value={code}>{label}</option>
          ))}
        </GuideSelect>
      </label>
      <div aria-live="polite">{translated && <p lang={second}>{translated}</p>}</div>
    </div>
  );
}

export default function GuideSupportPlan({ item, sections, selected, translateText: t, onClose }) {
  const [full, setFull] = useState(!selected);
  const heading = useRef(null);
  const guide = useGuideActions();
  const urgent = item.isEmergency || item.redFlag;
  // Keep urgent actions available alongside a quick answer without making
  // people scroll through the action list to reach the phrase they asked for.
  const visible = full ? sections : [selected, ...sections.filter(section =>
    item.isEmergency && section.actions && section !== selected)];
  const warning = <CareTeamWarning support item={item} isTerm={Boolean(item.term)} translateText={t} />;
  const showPlan = () => {
    setFull(true);
    heading.current.focus({ preventScroll: true });
    heading.current.closest('.guide-dialog-body').scrollTop = 0;
  };

  return (
    <GuideDialog reading className="guide-result" title={t(full ? 'Support plan' : selected.name)} closeLabel={t('Close')} onClose={onClose}>
      <div className="guide-plan" data-no-translate="true">
        <h3 ref={heading} tabIndex={-1}>{t(item.title)}</h3>
        {urgent && warning}
        <div className="guide-pack">
          {visible.map(section => {
            const { name, kind, text, actions } = section;
            return (
              <section key={kind}>
                {(full || section !== selected) && <h4>{t(name)}</h4>}
                {actions ? (
                  <>
                    <LessonActions item={item} translateText={t} />
                    {guide && !urgent && !item.term && <AskForHelp title={item.title} />}
                  </>
                ) : <Conversation item={item} kind={kind} text={text} translateText={t} />}
              </section>
            );
          })}
        </div>
        {!urgent && warning}
        {!full && (
          <button type="button" className="guide-expand" onClick={showPlan}>
            <ClipboardList aria-hidden="true" size={19} />{t('View support plan')}
          </button>
        )}
      </div>
    </GuideDialog>
  );
}
