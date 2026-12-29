// Suggestions are selected from this fixed list, never composed from lesson text.
export const helpRequests = [
  {
    id: 'dinner',
    label: { en: 'Bring dinner', es: 'Traer la cena', fr: 'Apporter le dîner', ht: 'Pote manje pou aswè' },
    message: {
      en: 'Could you bring dinner tomorrow so we can spend more time resting?',
      es: '¿Podrías traernos la cena mañana para que podamos descansar un poco más?',
      fr: 'Pourrais-tu nous apporter le dîner demain pour qu’on puisse se reposer un peu plus ?',
      ht: 'Èske ou ta ka pote manje pou nou demen aswè pou nou ka pran plis tan repoze?'
    }
  },
  {
    id: 'laundry',
    label: { en: 'Help with laundry', es: 'Ayudar con la ropa', fr: 'Aider avec la lessive', ht: 'Ede lave rad' },
    message: {
      en: 'Could you help us with a load of laundry this week?',
      es: '¿Podrías ayudarnos a lavar una carga de ropa esta semana?',
      fr: 'Pourrais-tu nous aider à faire une lessive cette semaine ?',
      ht: 'Èske ou ta ka ede nou lave yon chaj rad semèn sa a?'
    }
  },
  {
    id: 'short-visit',
    label: { en: 'Keep a visit short', es: 'Hacer una visita breve', fr: 'Faire une courte visite', ht: 'Fè yon ti vizit kout' },
    message: {
      en: 'Could we keep your visit short so we have some time to rest afterward?',
      es: '¿Podemos hacer que tu visita sea breve para tener tiempo de descansar después?',
      fr: 'Pourrais-tu limiter la durée de ta visite pour qu’on puisse se reposer après ?',
      ht: 'Èske w ta ka fè yon ti vizit kout pou n gen tan repoze apre?'
    }
  },
  {
    id: 'errands',
    label: { en: 'Run an errand', es: 'Hacer un mandado', fr: 'Faire une course', ht: 'Fè yon komisyon' },
    message: {
      en: 'Could you pick up a few things from the store for us this week?',
      es: '¿Podrías recoger unas cosas de la tienda para nosotros esta semana?',
      fr: 'Pourrais-tu nous prendre quelques articles au magasin cette semaine ?',
      ht: 'Èske ou ta ka achte kèk bagay nan magazen an pou nou semèn sa a?'
    }
  },
  {
    id: 'tidying',
    label: { en: 'Help tidy up', es: 'Ayudar a ordenar', fr: 'Aider à ranger', ht: 'Ede ranje kay la' },
    message: {
      en: 'Could you help us tidy up a little when you have time?',
      es: '¿Podrías ayudarnos a ordenar un poco cuando tengas tiempo?',
      fr: 'Pourrais-tu nous aider à ranger un peu quand tu auras le temps ?',
      ht: 'Èske ou ta ka ede nou ranje yon ti kras lè ou gen tan?'
    }
  },
  {
    id: 'ride',
    label: { en: 'Ask for a ride', es: 'Pedir que nos lleven', fr: 'Demander un trajet', ht: 'Mande yon woulib' },
    message: {
      en: 'Could you give us a ride sometime this week? We can work out the details together.',
      es: '¿Podrías llevarnos en auto algún día de esta semana? Podemos ponernos de acuerdo en los detalles.',
      fr: 'Pourrais-tu nous conduire quelque part cette semaine ? On pourra convenir des détails ensemble.',
      ht: 'Èske ou ta ka ban nou yon woulib yon lè semèn sa a? Nou ka pale sou detay yo ansanm.'
    }
  },
  {
    id: 'dishes',
    label: { en: 'Help with dishes', es: 'Ayudar con los platos', fr: 'Aider avec la vaisselle', ht: 'Ede lave asyèt' },
    message: {
      en: 'Could you help us wash the dishes sometime this week?',
      es: '¿Podrías ayudarnos a lavar los platos algún día de esta semana?',
      fr: 'Pourrais-tu nous aider à faire la vaisselle cette semaine ?',
      ht: 'Èske ou ta ka ede nou lave asyèt yo yon lè semèn sa a?'
    }
  },
  {
    id: 'snack',
    label: { en: 'Bring a snack', es: 'Traer un refrigerio', fr: 'Apporter une collation', ht: 'Pote yon ti goute' },
    message: {
      en: 'Could you bring us a snack today? I can tell you what sounds good.',
      es: '¿Podrías traernos algo de comer hoy? Te puedo decir qué se nos antoja.',
      fr: 'Tu pourrais nous apporter une collation aujourd’hui ? Je te dirai ce qui nous ferait plaisir.',
      ht: 'Èske w ka pote yon ti goute pou nou jodi a? M ap di w sa nou ta renmen.'
    }
  },
  {
    id: 'space',
    label: { en: 'Ask for quiet time', es: 'Pedir un momento de calma', fr: 'Demander un moment au calme', ht: 'Mande yon ti tan trankil' },
    message: {
      en: 'Could you text instead of calling today? We’ll get back to you when we have a quiet moment.',
      es: '¿Podrías escribirnos en vez de llamar hoy? Te responderemos cuando tengamos un momento de calma.',
      fr: 'Tu pourrais nous envoyer un message au lieu d’appeler aujourd’hui ? On te répondra dès qu’on aura un moment au calme.',
      ht: 'Èske w ka voye mesaj olye w rele nou jodi a? N ap reponn ou lè nou jwenn yon ti tan trankil.'
    }
  },
  {
    id: 'encouragement',
    label: { en: 'Send a kind message', es: 'Enviar unas palabras de ánimo', fr: 'Envoyer un mot d’encouragement', ht: 'Voye yon ti mo ankourajman' },
    message: {
      en: 'Could you send us a few words of encouragement today? It would mean a lot.',
      es: '¿Podrías enviarnos unas palabras de ánimo hoy? Significaría mucho para nosotros.',
      fr: 'Tu pourrais nous envoyer un petit mot d’encouragement aujourd’hui ? Ça nous ferait vraiment plaisir.',
      ht: 'Èske w ka voye kèk pawòl ankourajman pou nou jodi a? Sa t ap fè nou anpil plezi.'
    }
  },
  {
    id: 'check-in',
    label: { en: 'Check in later', es: 'Preguntar cómo estamos', fr: 'Prendre de nos nouvelles', ht: 'Pran nouvèl nou' },
    message: {
      en: 'Could you check in by text later today? A quick message would help.',
      es: '¿Nos escribirías más tarde para ver cómo estamos? Un mensaje breve nos ayudaría.',
      fr: 'Tu pourrais prendre de nos nouvelles par texto un peu plus tard aujourd’hui ? Un petit mot nous ferait du bien.',
      ht: 'Èske w ka voye yon mesaj pou pran nouvèl nou pita jodi a? Yon ti mo t ap ede nou.'
    }
  },
  {
    id: 'general',
    label: { en: 'Ask for a hand', es: 'Pedir una mano', fr: 'Demander un coup de main', ht: 'Mande yon koutmen' },
    message: {
      en: 'Would you be available to lend a hand today? We can work out the details together.',
      es: '¿Tendrías tiempo para echarnos una mano hoy? Podemos ponernos de acuerdo sobre los detalles.',
      fr: 'Tu aurais un moment pour nous donner un coup de main aujourd’hui ? On peut en parler ensemble.',
      ht: 'Èske w ta gen tan ban nou yon koutmen jodi a? Nou ka pale sou detay yo ansanm.'
    }
  }
];

// Ask for practical backup without disclosing the selected stage or passing
// along a private conversation. A personal decision stays with the couple.
const dailyRequests = new Map([
  ['offerSnack', 'snack'], ['visitQuestions', 'general'], ['chore', 'tidying'],
  ['visitRide', 'ride'], ['checkIn', 'check-in'], ['touch', 'space'],
  ['room', 'space'], ['encourage', 'encouragement'], ['voice', 'general'],
  ['helpNow', 'general'], ['prepareMeal', 'dinner'], ['rest', 'short-visit'],
  ['housework', 'dishes'], ['soothe', 'general'], ['coping', 'check-in']
]);

const matches = [
  ['laundry', /\b(laundry|wash (?:baby and mom )?(?:clothes|laundry)|clothes)\b/i],
  ['dishes', /\b(dishes|dishwashing)\b/i],
  ['short-visit', /\b(visitor|visitors|visiting hours|short visits|social invites)\b/i],
  ['ride', /\b(ride|transportation|trip home)\b/i],
  ['errands', /\b(errands?|grocer(?:y|ies)|store|restock|stock bathroom|refill pads)\b/i],
  ['tidying', /\b(tidy|cleaning|clean up|trash|floors|walkways|walking paths|clear sitting area)\b/i],
  ['dinner', /\b(meals?|dinner|food|snacks|kitchen)\b/i]
];

export function suggestedRequestId(title, action, taskId) {
  if (taskId) return dailyRequests.get(taskId) || 'general';
  // Prefer the selected step; use its lesson title only when the step has no match.
  for (const value of [action, title]) {
    if (typeof value !== 'string') continue;
    const match = matches.find(([, pattern]) => pattern.test(value));
    if (match) return match[0];
  }
  return 'general';
}
