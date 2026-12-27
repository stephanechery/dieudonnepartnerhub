import React, { useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, Clock, HandHeart, ShieldAlert, Volume2
} from 'lucide-react';
import { promptForGuideCard } from './mainGuidePrompts';
import { generalWarning } from './glossary/en';
import GuideDialog, { openFromButton } from './GuideDialog';
import GuideSupportPlan, { CareTeamWarning } from './GuideSupportPlan';
import { lessonSupport, lessonTerms, termDefinition } from './lessonSupport';

// Keep any future English fallback readable with the correct pronunciation.
function ReaderText({ as: Tag = 'p', translateText, children }) {
  const value = translateText(children);
  return <Tag lang={value === children ? 'en' : undefined}>{value}</Tag>;
}

function CardHeader({ stageTitle, title, cardNumber, totalCards, topic, isTerm, isFlipped, translateText: t, children }) {
  return (
    <header>
      <div className="guide-position">
        <strong>{t(stageTitle)}</strong>
        <span>{t(isTerm ? 'Term' : 'Card')} {cardNumber} {t('of')} {totalCards}</span>
        <span>{!isTerm && !isFlipped && <Clock size={17} aria-hidden="true" />}{t(topic)}</span>
      </div>
      <div className="guide-markers" aria-hidden="true">
        {Array.from({ length: totalCards }, (_, index) =>
          <span key={index} data-read-to={index < cardNumber} />
        )}
      </div>
      <h3>{t(title)}</h3>
      {children}
    </header>
  );
}

function RelatedTerms({ title, translateText: t }) {
  const [selected, setSelected] = useState(null);
  const terms = lessonTerms(title);
  if (!terms.length) return null;
  return (
    <div className="guide-definitions">
      {terms.map(item => (
        <button
          key={item.term}
          type="button"
          aria-haspopup="dialog"
          aria-label={t('Definition: {term}').replace('{term}', t(item.term))}
          onClick={openFromButton(() => setSelected(item))}
        >
          <BookOpen size={18} aria-hidden="true" />{t(item.term)}
        </button>
      ))}
      {selected && (
        <GuideDialog reading className="guide-definition" title={t(selected.term)} closeLabel={t('Close')} onClose={() => setSelected(null)}>
          <p>{t(termDefinition(selected))}</p>
          <CareTeamWarning item={selected} isTerm translateText={t} />
        </GuideDialog>
      )}
    </div>
  );
}

function CardNavigation({ canBack, canNext, isFlipped, isTerm, item, language, onBack, onFlip, onNext, nextStep, translateText: t }) {
  const [showActions, setShowActions] = useState(false);
  const review = !canNext && item.isEmergency;
  const back = isTerm ? 'Back to term' : 'Back to lesson';
  const next = isTerm ? 'Next term' : 'Next card';
  return (
    <footer>
      <div className="guide-move">
        <button type="button" onClick={isFlipped ? onFlip : onBack} disabled={!isFlipped && !canBack}>
          <ArrowLeft size={18} aria-hidden="true" />{t(isFlipped ? back : 'Back')}
        </button>
        {review ? (
          <button type="button" className="guide-primary" aria-haspopup="dialog" onClick={openFromButton(() => setShowActions(true))}>
            <ShieldAlert size={19} aria-hidden="true" />{t('Review urgent actions')}
          </button>
        ) : (canNext || nextStep) && (
          <button type="button" className="guide-primary" onClick={canNext ? onNext : nextStep.onClick}>
            {t(canNext ? (isFlipped ? next : 'Next') : nextStep.label)}<ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
        {showActions && (
          <GuideSupportPlan
            item={item}
            sections={lessonSupport(item, language, t).sections}
            translateText={t}
            onClose={() => setShowActions(false)}
          />
        )}
      </div>
    </footer>
  );
}

function Lesson({ item, stageTitle, structured, featuredAction, onFlip, isTerm, translateText: t }) {
  const action = isTerm ? item.partnerTips[0] : featuredAction || item.checklist[0] || 'Choose one useful support action.';
  return (
    <>
      <section className="guide-explanation">
        <h4>{t('What is happening')}</h4>
        <ReaderText translateText={t}>{structured.bodyChanges}</ReaderText>
        {!isTerm && <RelatedTerms title={item.title} translateText={t} />}
      </section>
      <button type="button" className="guide-action" onClick={onFlip}>
        <HandHeart aria-hidden="true" />
        <span>
          <span>{t('Partner action')}</span>
          <ReaderText as="strong" translateText={t}>{action}</ReaderText>
        </span>
        <span>{t('View all actions')}<ArrowRight size={18} aria-hidden="true" /></span>
      </button>
      {isTerm ? (
        <section className="guide-explanation">
          <h4>{t('Why it matters')}</h4>
          <ReaderText translateText={t}>{structured.clinicalSignificance}</ReaderText>
        </section>
      ) : (
        <section className="guide-words">
          <h4>{t('What to say')}</h4>
          <blockquote>“{t(promptForGuideCard(item, stageTitle))}”</blockquote>
        </section>
      )}
    </>
  );
}

function Training({ aiEnabled, audioState, item, isTerm, onSpeak, structured, translateText: t }) {
  const audioLabel = t(aiEnabled ? 'Play checklist audio' : 'AI support is disabled');
  const task = value => <ReaderText key={value} as="li" translateText={t}>{value}</ReaderText>;
  return (
    <>
      <section className="guide-instructions">
        <div>
          <HandHeart aria-hidden="true" />
          <h4>{t(isTerm ? 'Partner Actions' : 'Partner Action')}</h4>
          {!isTerm && (
            <button
              type="button"
              onClick={onSpeak}
              aria-label={audioLabel}
              title={audioLabel}
              aria-busy={audioState === 'loading'}
              disabled={audioState !== 'idle' || !aiEnabled}
            >
              <Volume2 size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <ol>{isTerm ? item.partnerTips.map(task) : item.checklist.map(task)}</ol>
      </section>
      {isTerm ? (
        <>
          <section className="guide-explanation">
            <h4>{t('Clinical Meaning')}</h4>
            <ReaderText translateText={t}>{item.deepDive}</ReaderText>
          </section>
          <section className="guide-explanation">
            <h4>{t('Mother Impact')}</h4>
            <ReaderText translateText={t}>{structured.motherImpact}</ReaderText>
          </section>
        </>
      ) : (
        <>
          <section className="guide-explanation">
            <h4>{t('Real-World Scenario')}</h4>
            <p>“{t(item.scenario)}”</p>
          </section>
          <dl className="guide-compare">
            <div><dt>{t('Myth')}</dt><dd>{t(item.myth)}</dd></div>
            <div><dt>{t('Fact')}</dt><dd>{t(item.fact)}</dd></div>
          </dl>
        </>
      )}
    </>
  );
}

function ReaderCard(props) {
  const { isFlipped, isTerm, item, onFlip, sectionTitle, stageTitle, structured, translateText: t } = props;
  const title = isTerm ? item.term : item.title;
  const training = isTerm ? 'Term training' : 'Partner action training';
  const topic = isTerm ? item.stage : 'About 4 minutes';
  const hasEnglishFallback = isTerm && props.language && props.language !== 'en' &&
    [item.redFlag || generalWarning, item.deepDive, ...item.partnerTips, ...Object.values(structured)]
      .some(text => text && t(text) === text);
  const flip = event => {
    const article = event.currentTarget.closest('article');
    onFlip();
    // The trigger is replaced by the other side. Keep the reader at its start.
    window.requestAnimationFrame(() => {
      article.focus({ preventScroll: true });
      article.scrollIntoView({ block: 'start' });
    });
  };

  return (
    <article tabIndex={-1} aria-label={t(title)} className="guide-lesson">
      <CardHeader
        {...props}
        title={title}
        stageTitle={isTerm ? sectionTitle : stageTitle}
        topic={isFlipped ? training : topic}
      >
        {!isFlipped && <ReaderText translateText={t}>{structured.definition}</ReaderText>}
        {hasEnglishFallback && (
          <p className="guide-locale">{t('Some details are in English.')}</p>
        )}
      </CardHeader>
      {isFlipped ? <Training {...props} /> : <Lesson {...props} onFlip={flip} />}
      <CareTeamWarning item={item} isTerm={isTerm} translateText={t} />
      <CardNavigation {...props} onFlip={flip} />
    </article>
  );
}

export const MainGuideLearningCard = ReaderCard;
export const MainGuideTermCard = props => <ReaderCard {...props} isTerm />;
