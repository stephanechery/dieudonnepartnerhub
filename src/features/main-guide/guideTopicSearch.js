// Search only the supplied, public topic entries. No query or result is stored.
const normalize = value => String(value ?? '')
  .normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');

const visitorQueries = new Set([
  'visitor', 'visitors', 'visit', 'visits', 'visita', 'visitas',
  'visiteur', 'visiteurs', 'visite', 'visites', 'vizit', 'vizite',
  'family wants to come over', 'my family wants to come over', 'people coming over', 'friends dropping by',
  'mi familia quiere venir', 'mi familia quiere visitarnos', 'ma famille veut venir',
  'ma famille veut nous rendre visite', 'fanmi m vle vin we nou', 'fanmi m vle vin vizite nou',
]);
const lactationQueries = new Set(['breastfeeding', 'breast feeding', 'nursing', 'lactancia', 'allaitement', 'bay tete']);
// Deliberately exact phrases: common household situations, not medical triage.
const situationQueries = new Map([
  ['kitchen and meal support', new Set([
    'prepare meals', 'help with meals', 'food for after birth', 'cook for her',
    'preparar comidas', 'cocinar para ella', 'preparer les repas', 'cuisiner pour elle',
    'prepare manje', 'kwit manje pou li',
  ])],
  ['bedroom recovery setup', new Set([
    'help her rest', 'set up a place to rest', 'ayudarla a descansar',
    'aider a se reposer', 'l aider a se reposer', 'ede l repoze', 'ede l pran repo',
  ])],
  ['laundry and cleaning support', new Set([
    'do the laundry', 'help with laundry', 'hacer la colada', 'lavar la ropa',
    'faire la lessive', 'aider avec le linge', 'fe lesiv', 'ede ak lesiv',
  ])],
  ['prenatal home prep', new Set([
    'prepare the house for baby', 'getting the house ready for baby',
    'preparar la casa para el bebe', 'preparer la maison pour bebe',
    'prepare kay la pou tibebe a',
  ])],
]);

export function searchGuideTopics(entries, query) {
  const needle = normalize(query);
  if (!needle) return [];
  // Allow question openers without matching on a fragment of a longer concern.
  const situation = needle.replace(/^(?:how (?:can|do) i|como puedo|comment (?:puis je|faire pour)|kijan (?:m|mwen) (?:ka|kapab)) /, '');
  const literal = query.trim().toLowerCase();
  const words = needle.split(' ');
  return entries.map((entry, index) => {
    const title = normalize(entry.title);
    const source = normalize(entry.sourceTitle);
    const description = normalize(entry.description);
    const all = `${title} ${source} ${description}`;
    let score = 0;
    // A lesson and a definition may differ only by punctuation (e.g. & vs /).
    if (entry.title.toLowerCase() === literal) score = 1050;
    else if (title === needle) score = 1000;
    else if (source === needle) score = 950;
    else if (source === 'visitor boundaries' && visitorQueries.has(situation)) score = 900;
    else if (source === 'lactation physiology' && lactationQueries.has(needle)) score = 900;
    else if (situationQueries.get(source)?.has(situation)) score = 900;
    else if (title.includes(needle)) score = 800;
    else if (source.includes(needle)) score = 700;
    else if (description.includes(needle)) score = 500;
    else if (words.every(word => all.includes(word))) score = 400;
    return { entry, index, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(result => result.entry);
}
