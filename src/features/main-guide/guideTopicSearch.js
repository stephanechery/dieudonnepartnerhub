// Search only the supplied, public topic entries. No query or result is stored.
const normalize = value => String(value ?? '')
  .normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');

const visitorQueries = new Set([
  'visitor', 'visitors', 'visit', 'visits', 'visita', 'visitas',
  'visiteur', 'visiteurs', 'visite', 'visites', 'vizit', 'vizite',
]);
const lactationQueries = new Set(['breastfeeding', 'breast feeding', 'nursing', 'lactancia', 'allaitement', 'bay tete']);

export function searchGuideTopics(entries, query) {
  const needle = normalize(query);
  if (!needle) return [];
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
    else if (source === 'visitor boundaries' && visitorQueries.has(needle)) score = 900;
    else if (source === 'lactation physiology' && lactationQueries.has(needle)) score = 900;
    else if (title.includes(needle)) score = 800;
    else if (source.includes(needle)) score = 700;
    else if (description.includes(needle)) score = 500;
    else if (words.every(word => all.includes(word))) score = 400;
    return { entry, index, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(result => result.entry);
}
