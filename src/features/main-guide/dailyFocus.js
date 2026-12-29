import { supportStages } from './publicGuide.js';

// Keep same-day checkmarks from the previous checklist separate. None of
// these tasks is an exact match for a new suggestion.
export const earlierTasks = [
  { id: 'water', label: 'Hydration Goal Met' },
  { id: 'meal', label: 'Handed her food (no ask)' },
  { id: 'laundry', label: 'Clear of laundry' },
  { id: 'baby', label: 'Bonding/Soothing Time' },
  { id: 'listen', label: 'Active Listening Time' }
];

export const dailyTasks = {
  prenatal: [
    { id: 'offerSnack', label: 'Offer a drink or snack' },
    { id: 'visitQuestions', label: 'Write down her questions for the next visit' },
    { id: 'chore', label: 'Take care of a chore' },
    { id: 'visitRide', label: 'Plan the trip to the next visit' },
    { id: 'checkIn', label: 'Ask how she’s feeling and listen' }
  ],
  labor: [
    { id: 'touch', label: 'Ask if she wants touch or space' },
    { id: 'room', label: 'Adjust the room to her liking' },
    { id: 'encourage', label: 'Offer a few words of encouragement' },
    { id: 'voice', label: 'Speak up for her only if she asks' },
    { id: 'helpNow', label: 'Ask what would help right now' }
  ],
  postpartum: [
    { id: 'prepareMeal', label: 'Prepare a meal she likes' },
    { id: 'rest', label: 'Help her get some rest' },
    { id: 'housework', label: 'Handle the dishes or laundry' },
    { id: 'soothe', label: 'Offer to soothe the baby' },
    { id: 'coping', label: 'Ask how she’s coping and listen' }
  ]
};

const suggestions = Object.values(dailyTasks).flat();

// Identify a guide action by its source wording, not its card or translation.
// The same preparation step can appear on several cards.
export const actionKey = entry => entry.taskId ? 'task:' + entry.taskId : 'lesson:' + entry.action;

export function selectAction(actions, entry, selected) {
  const key = actionKey(entry);
  const exists = actions.some(item => actionKey(item) === key);
  if (exists === selected) return actions;
  return selected ? [...actions, entry] : actions.filter(item => actionKey(item) !== key);
}

// Keep the priority at the head of the list. Removing or un-starring it never
// promotes another item. A stale action in another tab cannot add itself back.
export function prioritizeAction(actions, entry, enabled) {
  const item = actions.find(value => actionKey(value) === actionKey(entry));
  if (!item || Boolean(item.priority) === enabled) return actions;
  const others = actions.filter(value => value !== item).map(value => {
    if (!value.priority) return value;
    const { priority, ...rest } = value;
    return rest;
  });
  const { priority, ...plain } = item;
  return [enabled ? { ...plain, priority: true } : plain, ...others];
}

// Suggestions always use their stage's checkmark, even if selected in a
// different stage. Count the full list, including collapsed actions, once.
export function checklistSummary(tasks, checklist, actions = []) {
  const selected = actions.map(entry => {
    const task = suggestions.find(task => task.id === entry.taskId);
    return { entry, task, checked: task ? Boolean(checklist[task.id]) : entry.done };
  });
  const chosenIds = new Set(actions.map(entry => entry.taskId));
  const remaining = tasks.filter(task => !chosenIds.has(task.id));
  return {
    selected,
    remaining,
    total: remaining.length + selected.length,
    completed: remaining.filter(task => checklist[task.id]).length + selected.filter(item => item.checked).length
  };
}

// Only use a term's scope when it points to a single stage. For a term
// spanning several stages, prefer the reader's last saved guide position.
export function suggestedStage(stage, termStage, lastStage) {
  if (stage === 'keyterms') {
    if (termStage === 'Labor') return 'labor';
    if (termStage === 'Pregnancy' || termStage === 'First Trimester') return 'prenatal';
    if (termStage?.endsWith('Postpartum') && !termStage.includes('/')) return 'postpartum';
    stage = lastStage;
  }
  if (stage === 'homeSetup') return 'postpartum';
  return supportStages.includes(stage) ? stage : 'prenatal';
}
