import { useEffect, useState } from 'react';
import { actionKey, prioritizeAction, selectAction } from './dailyFocus.js';
import { dayKeys, emptyDay, guideChoices, midnight, readDay, writeDay } from './guideDay.js';

export function useGuideDay(guide) {
  // Guide source IDs are locale independent and fixed for the life of this page.
  const [choices] = useState(() => guideChoices(guide));
  const [day, setDay] = useState(() => readDay(choices) || emptyDay());

  useEffect(() => {
    let timer;
    function sync() {
      const until = midnight();
      const saved = readDay(choices, window, until);
      setDay(previous => {
        if (previous.until !== until) return saved || emptyDay(until);
        if (previous.problem) return previous;
        if (previous.remember && saved === undefined) return { ...previous, remember: false, problem: 'clear' };
        return saved || (previous.remember ? emptyDay(until) : previous);
      });
      clearTimeout(timer);
      timer = setTimeout(sync, Math.max(1, until - Date.now()));
    }
    function changed(event) {
      if (event.key === null || dayKeys.includes(event.key)) sync();
    }
    sync();
    window.addEventListener('storage', changed);
    window.addEventListener('pageshow', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', changed);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [choices]);

  // Write only in response to a user's action, never on mount or translation.
  function update(change) {
    const until = midnight();
    const current = day.until === until ? day : emptyDay(until);
    let next = { ...current, ...change(current) };
    const opting = next.remember !== current.remember;
    if (next.remember && !opting) {
      // A second tab may have opted out before its storage event arrived.
      const saved = readDay(choices, window, until);
      if (saved === null) return setDay(emptyDay(until));
      if (!saved) return setDay({ ...next, remember: false, problem: 'clear' });
      // Apply the edit to the latest checks, even before the storage event.
      next = { ...saved, ...change(saved) };
    }
    if (opting || next.remember) {
      if (!writeDay(choices, next, window, until)) {
        const stale = current.remember && (!next.remember ||
          !writeDay(choices, { ...next, remember: false }, window, until));
        next.problem = stale || current.problem === 'clear' ? 'clear' : 'save';
        next.remember = false;
      } else {
        delete next.problem;
      }
    }
    setDay(next);
  }
  return {
    ...day,
    setRemember: remember => update(() => ({ remember })),
    setStageOverride: stageOverride => update(() => ({ stageOverride })),
    setSelected: (entry, selected) => update(({ actions }) => ({
      actions: selectAction(actions, entry, selected)
    })),
    setPriority: (entry, enabled) => update(({ actions }) => ({
      actions: prioritizeAction(actions, entry, enabled)
    })),
    setActionDone: (entry, done) => update(({ actions }) => ({
      actions: actions.map(item => actionKey(item) === actionKey(entry) ? { ...item, done } : item)
    })),
    onToggleTask: id => update(({ checklist }) => ({ checklist: { ...checklist, [id]: !checklist[id] } }))
  };
}
