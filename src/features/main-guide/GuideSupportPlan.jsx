import React from 'react';
import { ShieldAlert } from 'lucide-react';
import GuideDialog from './GuideDialog';
import { generalWarning } from './glossary/en';
import { lessonTerms } from './lessonSupport';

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

export default function GuideSupportPlan({ item, sections, selected, translateText: t, onClose }) {
  // Match the selected tool first while keeping the rest of the plan available.
  // An urgent warning always precedes the text, including on small screens.
  const order = selected ? [selected, ...sections.filter(section => section !== selected)] : sections;
  const warning = <CareTeamWarning support item={item} isTerm={Boolean(item.term)} translateText={t} />;
  return (
    <GuideDialog reading className="guide-result" title={t('Support plan')} closeLabel={t('Close')} onClose={onClose}>
      <div className="guide-plan" data-no-translate="true">
        <h3>{t(item.title)}</h3>
        {item.isEmergency && warning}
        <div className="guide-pack">
          {order.map(({ name, text, actions }) => (
            <section key={name}>
              <h4>{t(name)}</h4>
              {actions
                ? <ul>{actions.map(action => <li key={action}>{action}</li>)}</ul>
                : <p>{text}</p>}
            </section>
          ))}
        </div>
        {!item.isEmergency && warning}
      </div>
    </GuideDialog>
  );
}
