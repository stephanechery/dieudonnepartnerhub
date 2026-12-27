export const coachFocusModes = [
  'Breathing rhythm, anxiety de-escalation, and emotional anchoring',
  'Back labor comfort, hip squeeze technique, and position changes',
  'Transition phase language, confidence cues, and stamina support',
  'Hospital communication, B.R.A.I.N. advocacy, and calm decision prompts',
  'Pushing-stage coaching, rest-between-waves strategy, and hydration cadence'
];

export const mealFocusModes = [
  'Iron repletion and blood-loss recovery',
  'Fiber and gentle digestion support',
  'High-protein tissue repair and energy stability',
  'Hydration-forward breastfeeding support',
  'Fast, one-pan recovery meals for low-energy days'
];

const postpartumMealIdeas = [
  {
    priority: 'iron',
    focus: 'Iron repletion and blood-loss recovery',
    title: 'Turkey Lentil Recovery Bowl',
    options: [
      'Ground turkey, lentils, spinach, brown rice, and lemon yogurt sauce. Simmer lentils ahead, then warm everything in one skillet for a 15-minute bowl.',
      'Beef and black bean taco rice with avocado and salsa. Use microwave rice and canned beans so the meal lands fast without extra cleanup.',
      'Egg, spinach, and sweet potato hash with pumpkin seeds. Roast extra sweet potato once, then reheat portions with eggs through the week.'
    ],
    helps: [
      'Iron supports blood-loss recovery.',
      'Protein supports tissue repair and energy stability.',
      'Vitamin C from citrus or salsa helps iron absorption.',
      'Complex carbs help steady appetite during broken sleep.'
    ],
    execution: [
      'Buy pre-washed greens and microwave grains.',
      'Serve with a full water bottle before she asks.',
      'Pack leftovers in single-serving containers.'
    ]
  },
  {
    focus: 'Fiber and gentle digestion support',
    title: 'White Bean Chicken Soup',
    options: [
      'Rotisserie chicken, white beans, carrots, celery, broth, and parsley. Simmer for 20 minutes and keep it mild for an easier postpartum stomach.',
      'Oatmeal bowl with chia, berries, peanut butter, and Greek yogurt. Prep dry jars so breakfast only needs hot water or milk.',
      'Salmon, quinoa, cucumber, olive oil, and lemon. Use canned salmon when the household needs a no-cook option.'
    ],
    helps: [
      'Fiber supports constipation recovery.',
      'Warm fluids support hydration and comfort.',
      'Protein reduces blood sugar dips.',
      'Omega-3 fats support inflammation balance.'
    ],
    execution: [
      'Keep stool-softener-friendly meals soft and hydrated.',
      'Offer small portions more often.',
      'Avoid spicy experiments unless she asks for them.'
    ]
  },
  {
    focus: 'High-protein tissue repair and energy stability',
    title: 'Sheet-Pan Chicken and Sweet Potato',
    options: [
      'Chicken thighs, sweet potatoes, broccoli, olive oil, and garlic. Roast one tray and serve with yogurt sauce for extra protein.',
      'Cottage cheese toast with avocado, tomato, and boiled eggs. It works as a fast meal when no one has energy to cook.',
      'Bean and cheese quesadilla with spinach and guacamole. Use whole-grain tortillas and serve with fruit on the side.'
    ],
    helps: [
      'Protein supports incision, perineal, and muscle repair.',
      'Potassium-rich foods support fluid shifts.',
      'Healthy fats help satiety during feeding windows.',
      'A predictable meal prevents skipped eating.'
    ],
    execution: [
      'Cook once and portion twice.',
      'Bring food to her recovery spot.',
      'Set a 3-hour food check during the day.'
    ]
  },
  {
    priority: 'hydration',
    focus: 'Hydration-forward breastfeeding support',
    title: 'Brothy Noodle and Egg Bowl',
    options: [
      'Low-sodium broth, noodles, soft-boiled egg, shredded chicken, greens, and sesame oil. Keep broth ready so the bowl comes together quickly.',
      'Greek yogurt smoothie with berries, oats, peanut butter, and milk. Blend and serve with a straw during feeding or pumping.',
      'Tuna avocado rice bowl with cucumber and seaweed snacks. Use pouches and microwave rice for a low-effort meal.'
    ],
    helps: [
      'Fluids support hydration during feeding.',
      'Protein supports milk production demands.',
      'Sodium and potassium support fluid balance.',
      'Easy-to-eat meals reduce skipped calories.'
    ],
    execution: [
      'Refill water every time baby feeds.',
      'Set snacks within arm reach.',
      'Keep one one-handed meal ready daily.'
    ]
  },
  {
    priority: 'low-effort',
    focus: 'Fast, one-pan recovery meals for low-energy days',
    title: 'One-Pan Sausage, Beans, and Greens',
    options: [
      'Chicken sausage, cannellini beans, kale, tomatoes, and olive oil. Warm everything in one pan and finish with lemon.',
      'Frozen veggie fried rice with scrambled eggs and edamame. Add extra eggs for protein and keep seasoning gentle.',
      'Pesto chickpea pasta with peas and parmesan. Use one pot and save half for tomorrow.'
    ],
    helps: [
      'One-pan meals reduce partner execution friction.',
      'Beans and greens support iron, fiber, and minerals.',
      'Protein and carbs help stabilize energy.',
      'Leftovers protect the next recovery window.'
    ],
    execution: [
      'Keep two emergency meals in the pantry.',
      'Clean as the meal cooks.',
      'Serve before visitors or chores get attention.'
    ]
  }
];

const prenatalSupportPacks = [
  {
    focus: 'Appointment language and next-step clarity',
    explain:
      'If a term from an appointment feels unclear, write it down, repeat back what you heard, and ask the care team what it means for mom today.',
    examples: [
      'Ask: What should we watch for before the next appointment?',
      'Ask: Is this expected, or does it change her care plan?',
      'Ask: What would make this urgent tonight?'
    ],
    support: [
      'Take notes during the visit so mom does not have to hold every detail.',
      'Confirm the pharmacy, lab, or follow-up task before leaving.',
      'Keep the explanation calm and plain when you talk about it later.'
    ]
  },
  {
    focus: 'Comfort, hydration, and body-change support',
    explain:
      'Pregnancy symptoms can shift quickly. Your job is to lower friction: water nearby, food before she crashes, rest protected, and comfort options ready.',
    examples: [
      'For back or hip pain: offer pillows, warm packs, and slower transitions.',
      'For nausea: keep bland snacks close and reduce strong smells.',
      'For fatigue: handle one household task before she asks.'
    ],
    support: [
      'Set up her rest spot with water, charger, and snacks.',
      'Track symptom patterns without making her feel monitored.',
      'Call the provider when symptoms feel new, severe, or concerning.'
    ]
  },
  {
    focus: 'Warning-sign awareness',
    explain:
      'Some prenatal symptoms need fast action. Partners help by noticing changes early and making the call without waiting for mom to carry the decision alone.',
    examples: [
      'Call for heavy bleeding, severe headache, chest pain, or trouble breathing.',
      'Call for regular contractions before 37 weeks.',
      'Call for decreased fetal movement after mom has started tracking movement.'
    ],
    support: [
      'Keep the provider number and hospital location saved.',
      'Use clear language: We are concerned and need guidance now.',
      'If symptoms feel urgent, choose emergency care over waiting.'
    ]
  },
  {
    focus: 'Emotional steadiness before birth',
    explain:
      'Pregnancy can bring excitement and fear at the same time. Steady support means listening first, validating what she says, and helping turn worry into a next action.',
    examples: [
      'Say: I hear you. What would feel most helpful in the next hour?',
      'Say: Let us write that question down for the provider.',
      'Say: You do not have to figure this out alone.'
    ],
    support: [
      'Avoid fixing before listening.',
      'Protect quiet time after hard appointments.',
      'Bring up mental health support early if fear or sadness starts taking over daily life.'
    ]
  }
];

const laborCoachPacks = [
  {
    affirmations: ['Breathe low and slow.', 'You are doing this.', 'One wave at a time.', 'I am right here.', 'This contraction is ending.'],
    support: ['Offer water between contractions.', 'Use a hip squeeze during back pressure.', 'Dim lights and reduce room noise.', 'Guide her into a new position every 30 minutes.', 'Keep your voice slow and low.'],
    scripts: ['Your body knows this rhythm.', 'Let your shoulders drop.', 'We only have to do this one wave.', 'You are safe and supported.'],
    prompts: ['What are the benefits of this option?', 'What are the risks if we wait?', 'Can we have a minute to talk privately?']
  },
  {
    affirmations: ['Your breath is leading us.', 'You are powerful.', 'Let the wave pass through.', 'I have you.', 'Rest your jaw and hands.'],
    support: ['Apply sacral counter-pressure during back labor.', 'Offer cool cloths after each contraction.', 'Remind her to empty her bladder.', 'Ask staff about position options.', 'Protect quiet between checks.'],
    scripts: ['You do not have to answer anyone quickly.', 'I can ask the question for us.', 'Let us take the next breath together.', 'You are making progress.'],
    prompts: ['Are there alternatives we can try first?', 'What happens if we do nothing for now?', 'Is this urgent, or do we have time to decide?']
  },
  {
    affirmations: ['Stay with my voice.', 'You can soften into this.', 'Your baby is moving closer.', 'I see how hard you are working.', 'The next rest is coming.'],
    support: ['Count four slow breaths with her.', 'Anchor eye contact during transition.', 'Offer ice chips or sips if allowed.', 'Support side-lying or hands-and-knees positions.', 'Repeat only the phrase that calms her.'],
    scripts: ['I am proud of you.', 'You are not alone in this room.', 'The wave is peaking, now it is coming down.', 'Let us ask what this means before we decide.'],
    prompts: ['What is the medical reason for this recommendation?', 'How will this affect her pain or mobility?', 'What signs are you watching before the next step?']
  }
];

// Translate the atomic strings before formatting. The dialog and both share
// links consume the same plain text, including headings and list items.
const identity = text => text;
const list = (t, label, items) =>
  t(label) + ':\n' + items.map(item => '- ' + t(item)).join('\n');

export function buildPostpartumMealIdea(historyLength = 0, focus, t = identity) {
  const selected = focus && postpartumMealIdeas.find(idea => idea.priority === focus);
  const idea = selected || postpartumMealIdeas[historyLength % postpartumMealIdeas.length];
  return [
    t('Recovery focus') + ': ' + t(idea.focus),
    ...['Meal Option A', 'Meal Option B', 'Meal Option C'].map((label, offset) =>
      t(label) + ': ' + t(idea.options[(historyLength + offset) % idea.options.length])
    ),
    list(t, 'Why It Helps', idea.helps),
    list(t, 'Partner Execution Tip', idea.execution)
  ].join('\n\n');
}

export function buildPrenatalSupportPack(term = '', historyLength = 0, t = identity) {
  const cleanTerm = term.trim();
  const pack = prenatalSupportPacks[historyLength % prenatalSupportPacks.length];
  const explanation = cleanTerm
    ? t('{term} is worth clarifying with the care team in plain terms. Ask what it means for mom, baby, and the next care step.')
      .replace('{term}', () => cleanTerm)
    : t(pack.explain);
  return [
    t('Prenatal focus') + ': ' + (cleanTerm || t(pack.focus)),
    t('Plain-language explanation') + ':\n' + explanation,
    list(t, 'Applied examples', pack.examples),
    list(t, 'Partner support actions', pack.support),
    list(t, 'Quick check', [
      'What is the one question you should ask next?',
      'What symptom or instruction should you track?',
      "What can you take off mom's plate today?"
    ])
  ].join('\n\n');
}

export function buildLaborCoachPack(historyLength = 0, t = identity) {
  const focus = coachFocusModes[historyLength % coachFocusModes.length];
  const pack = laborCoachPacks[historyLength % laborCoachPacks.length];
  return [
    t('Labor focus') + ': ' + t(focus),
    list(t, 'Affirmations', pack.affirmations),
    list(t, 'Hands-On Support', pack.support),
    list(t, 'Real-Time Scripts', pack.scripts),
    list(t, 'Advocacy Prompts', pack.prompts)
  ].join('\n\n');
}
