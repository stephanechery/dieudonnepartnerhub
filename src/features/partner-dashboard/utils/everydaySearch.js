// Local public catalog vocabulary only. Search text never needs to be saved.
export const normalizeSearch = value => String(value || "").toLowerCase().normalize("NFKD")
  .replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const stopWords = new Set((
  "i me my we our need want help a an the to for with at of is feel feeling please can get some do you your " +
  "yo necesito necesitamos ayuda un una el la los las de del para con por quiero siento " +
  "je nous besoin aide une le les des du pour avec au aux suis sens " +
  "mwen nou bezwen ede yon nan pou ak santi m"
).split(" "));

// Prefer a named program or specific need over a general audience match.
// Each value is a resource ID, never a new service, assessment or referral.
const concepts = [
  ["indiana-wic", 60, /\bwic\b/],
  ["indiana-transport", 40, /\b(rides?|transport|transportation|transporte|traslado|trajet|transpo|woulib)\b/],
  ["feeding-support", 48, /\b(feeding(?! america)|breastfeeding|lactancia|alimentacion del bebe|allaitement|nourrir le bebe|bay (tibebe|bebe)( a)? (manje|tete))\b/],
  ["food-bank", 40, /\b(food|groceries|grocery|hungry|comida|alimentos|hambre|nourriture|les courses|faim|manje|pwovizyon|grangou)\b/],
  ["partner-mental-health", 40, /\b(overwhelmed|overwhelming|abrumad[oa]|depassee?|debordee?|akable)\b/],
  ["dad-support", 28, /\b(dads?|fathers?|papas?|padres?|peres?)\b/],
  ["father-education", 18, /\b(dads?|fathers?|papas?|padres?|peres?)\b/],
];

// Keep direct crisis contact or the warning-sign resource above routine
// matches when a search combines several needs. No symptoms are assessed.
const warning = /\b(bleeding|breathing|emergency|fainting|headache|preeclampsia|safety|seizure|swelling|urgent|vision|warning|sangrado|emergencia|convulsion|saignement|urgence|senyen|ijans)\b/;
const crisis = /\b(988|self harm|suicide|suicidal|crisis|suicidio|crise|suicidaire|kriz|swisid)\b/;

// Prepare once per query. Short terms are whole words: "twice" isn't WIC.
export function prepareSearch(rawQuery) {
  const query = normalizeSearch(rawQuery);
  const tokens = query.split(" ").filter(Boolean);
  const meaningful = tokens.filter(token => !stopWords.has(token));
  const terms = meaningful.length ? meaningful : tokens;
  const scores = new Map();
  for (const [id, score, pattern] of concepts) {
    if (pattern.test(query)) scores.set(id, score);
  }
  if (warning.test(query)) scores.set("urgent-warning-signs", 65);
  if (crisis.test(query)) scores.set("call-text-988", 75);
  if (/\b911\b/.test(query)) scores.set("call-911", 80);

  const safetyIntent = scores.has("urgent-warning-signs") || scores.has("call-text-988") || scores.has("call-911");
  return {
    query, terms, safetyIntent,
    score(id, normalizedText) {
      if (scores.has(id)) return scores.get(id);
      const words = normalizedText.split(/[ -]+/);
      return terms.every(token => words.some(word =>
        word === token || (token.length >= 4 && word.startsWith(token))
      )) ? 1 : 0;
    },
  };
}
