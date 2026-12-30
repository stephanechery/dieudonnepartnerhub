import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, BookOpen, Bookmark, ChevronDown, ClipboardList,
  ExternalLink, Globe, Menu, Moon, Sun, X,
} from 'lucide-react';
import dieudonneDarkLogo from '../../assets/Dieudonne_Dark_Logo.png';
import { publicGuidePath, supportStages, welcomeCopy } from './publicGuide';
import { stageConversations } from './stageConversations';
import { useGuideActions } from './GuideActions';
import { ConversationLanguage } from './GuideDialog';
import './publicGuide.css';

function HubLink({ text, className = '' }) {
  return (
    <a className={'welcome-button ' + className} href="/partner-dashboard">
      {text}<ArrowRight aria-hidden="true" />
    </a>
  );
}

export function WelcomeHeader({ language, options, onLanguage, darkMode, onTheme, inGuide, onNavigate }) {
  const copy = welcomeCopy[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const links = useRef(null);
  const publicLinks = (
    <>
      <a href="/partner-orgs">{copy.orgs}</a>
      <a href="/partner-demo">{copy.demo}</a>
    </>
  );

  useEffect(() => {
    if (!menuOpen) return;
    // Touch WebKit doesn't always focus the trigger before the first Tab.
    links.current?.querySelector('a')?.focus({ preventScroll: true });
    const dismiss = event => {
      if (!links.current?.contains(event.target) && !menuButton.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const escape = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [menuOpen]);

  return (
    <header data-no-translate="true" className="welcome-header">
      <a className="welcome-skip" href="#public-main">{copy.skip}</a>
      <div className="welcome-frame welcome-bar">
        <a className="welcome-brand" href="/" aria-label={'Dieudonne Partner Hub · ' + copy.home} onClick={onNavigate}>
          <picture>
            <source type="image/webp" srcSet="/assets/partner-wordmark.webp" />
            <img src={dieudonneDarkLogo} alt="Dieudonne" width="3172" height="1041" />
          </picture>
          <span>Partner Hub</span>
        </a>
        <nav className="welcome-links" aria-label={copy.navigation}>{publicLinks}</nav>
        <label className="welcome-language">
          <Globe aria-hidden="true" />{language.toUpperCase()}<ChevronDown aria-hidden="true" />
          <select aria-label={copy.language} value={language} onChange={event => onLanguage(event.target.value)}>
            {options.map(option => <option key={option.code} value={option.code} lang={option.code}>{option.label}</option>)}
          </select>
        </label>
        <button type="button" className="welcome-theme" onClick={onTheme} aria-label={darkMode ? copy.light : copy.dark}
          title={darkMode ? copy.light : copy.dark}>
          {darkMode ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
        {inGuide && <HubLink text={copy.enter} className="welcome-outline" />}
        <button type="button" className="welcome-menu" aria-controls="welcome-links" aria-expanded={menuOpen}
          aria-label={copy.menu} ref={menuButton} onClick={() => setMenuOpen(value => !value)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="welcome-links" className="welcome-links welcome-mobile-links" aria-label={copy.navigation} data-open={menuOpen} ref={links}>
          {publicLinks}
          {inGuide && <a href="/" onClick={onNavigate}>{copy.home}</a>}
        </nav>
      </div>
    </header>
  );
}

const photos = {
  home: ['family-first', 'family'],
  prenatal: ['conversation-starters', 'listening'],
  labor: ['labor-support', 'breathing'],
  postpartum: ['after-birth', 'newborn'],
};

function FamilyPhoto({ stage = 'home', copy }) {
  const [filename, description] = photos[stage];
  const asset = '/assets/' + filename;
  return (
    <img className="welcome-photo"
      sizes={stage === 'home' ? '(max-width: 46rem) 94vw, (max-width: 67.5rem) and (max-aspect-ratio: 4/5) 94vw, (min-width: 86rem) 679px, 50vw' : '(max-width: 46rem) 94vw, (min-width: 86rem) 605px, 45vw'}
      srcSet={asset + '-768.webp 768w, ' + asset + '.webp 1536w'}
      src={asset + '.webp'}
      alt={copy[description]} width="1536" height="1024" />
  );
}

export function FamilyHome({ language, onNavigate, onResume }) {
  const copy = welcomeCopy[language];
  const today = useGuideActions();
  const secondary = useRef(null);
  const openPlan = today?.resumeSavedPlan && (event => {
    event.currentTarget.focus({ preventScroll: true });
    if (today.resumeSavedPlan()) {
      today.setChecklistDialog({ fallback: secondary, home: { until: today.until, revision: today.planRevision } });
    } else {
      // The opt-in expired while the tab was in the background.
      requestAnimationFrame(() => secondary.current?.focus({ preventScroll: true }));
    }
  });
  return (
    <main id="public-main" tabIndex={-1} data-no-translate="true">
      <section className="welcome-frame family-intro" aria-labelledby="family-title">
        <div>
          <h1 id="family-title">{copy.title} <span>{copy.accent}</span></h1>
          <p>{copy.intro}</p>
          <div className="family-actions">
            <HubLink text={copy.enter} />
            {openPlan || onResume ? (
              <button ref={secondary} className="family-explore" type="button" id="explore-guide"
                aria-haspopup={openPlan ? 'dialog' : undefined} onClick={openPlan || onResume}>
                {openPlan ? <ClipboardList aria-hidden="true" /> : <BookOpen aria-hidden="true" />}
                {openPlan ? copy.continuePlan : copy.continueGuide}
              </button>
            ) : (
              <a ref={secondary} className="family-explore" id="explore-guide" href="#family-stage-title" onClick={onNavigate}>
                <BookOpen aria-hidden="true" />{copy.explore}
              </a>
            )}
          </div>
        </div>
        <FamilyPhoto copy={copy} />
      </section>
      <nav className="family-stages" aria-labelledby="family-stage-title">
        <div className="welcome-frame">
          <h2 id="family-stage-title" tabIndex={-1}>{copy.stageQuestion}</h2>
          <div className="family-links">
            {supportStages.map(stage => {
              const [filename] = photos[stage];
              const [label, hint] = copy[stage];
              return (
                <a key={stage} id={'choose-' + stage} href={publicGuidePath(stage)} onClick={onNavigate}>
                  <img src={'/assets/' + filename + '-stage.webp'} width="480" height="320" alt="" decoding="async" />
                  <span><strong>{label}</strong>{hint}</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </main>
  );
}

function PromptText({ prompt, language }) {
  const [open, close] = language === 'fr' ? ['« ', ' »'] : ['“', '”'];
  return (
    <>
      <blockquote>{open}{prompt.question}{close}</blockquote>
      <p>{prompt.tip}</p>
    </>
  );
}

export function ConversationStarters({ stage, language, onStage, onExplore, index = 0, onPrompt }) {
  const copy = welcomeCopy[language];
  const { intro, prompts } = stageConversations[language][stage];
  const count = prompts.length;
  const move = offset => onPrompt((index + offset + count) % count);
  const prompt = prompts[index];
  const position = [index + 1, copy.of, count].join(' ');
  const guide = useGuideActions();
  const second = guide?.second;
  const translation = second !== language && stageConversations[second]?.[stage]?.prompts[index];

  return (
    <section data-no-translate="true" className="welcome-frame conversation" aria-labelledby="conversation-title">
      <h1 id="conversation-title">{copy.today}</h1>
      <p>{intro}</p>
      <div className="conversation-pair">
        <FamilyPhoto stage={stage} copy={copy} />
        <div className="conversation-content">
          <div className="conversation-controls">
            <label className="conversation-stage">
              {copy[stage][0]}<ChevronDown aria-hidden="true" />
              <select value={stage} aria-label={copy.changeStage} onChange={event => onStage(event.target.value)}>
                {supportStages.map(key => <option key={key} value={key}>{copy[key][0]}</option>)}
              </select>
            </label>
            <span aria-hidden="true">{position}</span>
            <button type="button" aria-label={copy.previous} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
            <button type="button" aria-label={copy.next} onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
          </div>
          <div aria-live="polite" aria-atomic="true" className="conversation-message">
            <span className="sr-only">{copy[stage][0]}, {position}. </span>
            <PromptText prompt={prompt} language={language} />
          </div>
          <button type="button" className="welcome-button" onClick={onExplore} aria-controls="guide-cards">
            {prompt.action}<ArrowDown aria-hidden="true" />
          </button>
          {guide?.options && (
            <div className="guide-conversation conversation-language">
              <ConversationLanguage guide={guide} t={guide.translateText} />
            </div>
          )}
        </div>
        {translation && (
          <div className="conversation-message conversation-translation" lang={second} aria-live="polite" aria-atomic="true">
            <PromptText prompt={translation} language={second} />
          </div>
        )}
      </div>
      <HubLink text={copy.enter} className="welcome-outline" />
    </section>
  );
}

export function ReaderBookmark({ language, position, onResume, onClear }) {
  if (!position) return null;
  const copy = welcomeCopy[language];
  const label = position.stage === 'homeSetup' ? copy.homeSetup : copy[position.stage][0];
  return (
    <div className="welcome-frame reader-bookmark" data-no-translate="true">
      <button type="button" className="reader-resume" onClick={onResume} aria-controls="guide-cards">
        <Bookmark aria-hidden="true" />
        <span>{copy.resume}<span>{label} · {copy.card} {position.step + 1}</span></span>
      </button>
      <button type="button" className="reader-clear" onClick={onClear}>{copy.clear}</button>
    </div>
  );
}

export function WelcomeFooter({ language, matchUrl }) {
  const copy = welcomeCopy[language];
  return (
    <footer data-no-translate="true" className="welcome-footer">
      <div className="welcome-frame">
        <p>© 2026 Dieudonne Foundation</p>
        <a href="/privacy">{copy.privacy}</a>
        <a href={matchUrl} target="_blank" rel="noopener noreferrer">
          {copy.match}<ExternalLink aria-hidden="true" /><span className="sr-only"> ({copy.newTab})</span>
        </a>
      </div>
    </footer>
  );
}
