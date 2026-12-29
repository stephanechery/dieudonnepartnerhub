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

// A pinned suggestion has one checkmark, even when it moves between stages.
// A distinct lesson focus or a focus from another stage is an extra item.
export function checklistSummary(tasks, checklist, focus) {
  const pinned = suggestions.find(task => task.id === focus?.taskId);
  const remaining = pinned ? tasks.filter(task => task.id !== pinned.id) : tasks;
  const focusDone = pinned ? checklist[pinned.id] : focus?.done;
  return {
    pinned,
    remaining,
    total: remaining.length + (focus ? 1 : 0),
    completed: remaining.filter(task => checklist[task.id]).length + (focusDone ? 1 : 0)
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
