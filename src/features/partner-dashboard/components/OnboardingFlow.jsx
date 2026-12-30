import React, { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Baby, CalendarDays, Check, Heart, HeartHandshake, Home,
  MessageCircle, ShieldCheck, Smile, UserRound, Users, Waves,
} from "lucide-react";
import { entryText } from "../data/entryCopy";
import {
  buildCompletedOnboarding, buildSkippedOnboarding, createEmptyOnboarding,
  normalizeOnboarding, onboardingPriorities, onboardingRoles,
} from "../data/onboarding";
import EntryHeader from "./EntryHeader";

const questions = [
  {
    field: "stage", title: "Where are you now?",
    options: [
      { id: "planning-ahead", label: "Planning ahead" },
      { id: "pregnant", label: "Pregnancy" },
      { id: "recently-delivered", label: "After birth" },
    ],
    icons: [CalendarDays, Heart, Baby],
  },
  {
    field: "supportRole", title: "What’s your role?", options: onboardingRoles,
    icons: [UserRound, Heart, Users, HeartHandshake],
  },
  {
    field: "priorities", title: "What would help most?", options: onboardingPriorities,
    icons: [Waves, MessageCircle, Home, Baby, Smile],
  },
];

export default function OnboardingFlow({
  profile, onSave, onDone, editing, checkOwner, language = "en", onLanguageChange, darkMode, onToggleTheme,
}) {
  const tx = (value) => entryText(language, value);
  const [answers, setAnswers] = useState(() => {
    const saved = normalizeOnboarding(profile.onboarding);
    if (saved.status !== "completed") return createEmptyOnboarding();
    return { ...saved, stage: saved.stage === "skip" ? "" : saved.stage };
  });
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const heading = useRef(null);
  const { field, title, options, icons } = questions[step];
  const multiple = field === "priorities";
  const count = tx("{step} of 3").replace("{step}", step + 1);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    heading.current.focus({ preventScroll: true });
  }, [step]);

  function select(id) {
    setAnswers((previous) => {
      if (!multiple) return { ...previous, [field]: id };
      const priorities = previous.priorities.includes(id)
        ? previous.priorities.filter((item) => item !== id)
        : [...previous.priorities, id].slice(0, 2);
      return { ...previous, priorities };
    });
  }

  async function save(skip) {
    if (saving || !checkOwner()) return;
    if (skip && editing) {
      onDone();
      return;
    }
    setSaving(true);
    setFailed(false);
    try {
      const result = await onSave(skip ? buildSkippedOnboarding(createEmptyOnboarding())
        : buildCompletedOnboarding({
            ...answers, pregnancyWeek: answers.stage === "pregnant" ? answers.pregnancyWeek : null,
          }));
      if (!result) throw new Error("Save failed");
      if (checkOwner()) onDone();
    } catch {
      setFailed(true);
      setSaving(false);
    }
  }

  return (
    <div className="ph-entry ph-setup" data-entry-theme={darkMode ? "dark" : "light"} data-no-translate="true">
      <EntryHeader {...{ language, onLanguageChange, darkMode, onToggleTheme }} />
      <main className="ph-questions">
        <div className="ph-setup-status">
          <div className="ph-steps">
            <span aria-live="polite">{count}</span>
            <div aria-hidden="true">{questions.map((question, index) =>
              <i key={question.field} data-filled={index <= step} />)}</div>
          </div>
          <button className="ph-text-action" type="button" onClick={() => save(true)} disabled={saving}>
            {tx(editing ? "Cancel" : "Skip setup")}
          </button>
        </div>
        <form onSubmit={(event) => {
          event.preventDefault();
          if (multiple) save(false);
          else setStep(step + 1);
        }}>
          <h1 ref={heading} tabIndex={-1} id="ph-question">{tx(title)}</h1>
          <p className="ph-subtitle" id="ph-setup-help">{tx(multiple
            ? "Choose up to two. We’ll highlight a topic based on your first choice." : "You can change this anytime.")}</p>
          <fieldset key={field} disabled={saving} aria-labelledby="ph-question" aria-describedby="ph-setup-help">
            {options.map(({ id, label }, index) => {
              const Icon = icons[index];
              const checked = multiple ? answers.priorities.includes(id) : answers[field] === id;
              const disabled = multiple && !checked && answers.priorities.length === 2;
              return (
                <label key={id} className="ph-choice" data-selected={checked}>
                  <span className="ph-choice-icon"><Icon aria-hidden="true" /></span>
                  {tx(label)}
                  <input type={multiple ? "checkbox" : "radio"} name={field} value={id}
                    checked={checked} disabled={disabled} onChange={() => select(id)} />
                  {multiple && checked && <span className="ph-choice-order" aria-hidden="true">
                    {answers.priorities.indexOf(id) + 1}<Check size={13} />
                  </span>}
                </label>
              );
            })}
          </fieldset>
          {!multiple && <div className="ph-clear">
            {answers[field] && <button type="button" className="ph-text-action" onClick={() => select("")} disabled={saving}>
              {tx("Clear choice")}
            </button>}
          </div>}
          {failed && <p role="alert">{tx("We couldn’t save that. Please try again.")}</p>}
          <div className="ph-setup-nav">
            {step > 0 && <button type="button" className="ph-secondary" disabled={saving}
              onClick={() => { setFailed(false); setStep(step - 1); }}>
              <ArrowLeft size={17} aria-hidden="true" />{tx("Back")}
            </button>}
            <button className="ph-primary" type="submit" disabled={saving}>
              {tx(saving ? "Saving…" : multiple ? "Save and view Today" : "Continue")}
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </form>
        <p className="ph-setup-note">
          <ShieldCheck size={20} aria-hidden="true" />{tx("Your answers help us suggest a focus for Today.")}
        </p>
      </main>
    </div>
  );
}
