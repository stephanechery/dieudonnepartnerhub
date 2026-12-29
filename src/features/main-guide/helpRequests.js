// Fixed, curated copy only. The timing slot is never populated from user text.
const times = {
  en: { today: 'today', tomorrow: 'tomorrow', week: 'this week' },
  es: { today: 'hoy', tomorrow: 'mañana', week: 'esta semana' },
  fr: { today: 'aujourd’hui', tomorrow: 'demain', week: 'cette semaine' },
  ht: { today: 'jodi a', tomorrow: 'demen', week: 'semèn sa a' }
};

const requests = [
  {
    id: 'dinner',
    label: { en: 'Bring dinner', es: 'Traer la cena', fr: 'Apporter le dîner', ht: 'Pote manje pou aswè' },
    copy: {
      en: t => `Could you bring dinner ${t} so we can spend more time resting?`,
      es: t => `¿Podrías traernos la cena ${t} para que podamos descansar un poco más?`,
      fr: t => `Pourrais-tu nous apporter le dîner ${t} pour qu’on puisse se reposer un peu plus ?`,
      ht: t => `Èske ou ta ka pote manje pou aswè pou nou ${t} pou nou ka pran plis tan repoze?`
    }
  },
  {
    id: 'laundry',
    label: { en: 'Help with laundry', es: 'Ayudar con la ropa', fr: 'Aider avec la lessive', ht: 'Ede lave rad' },
    copy: {
      en: t => `Could you help us with a load of laundry ${t}?`,
      es: t => `¿Podrías ayudarnos a lavar una carga de ropa ${t}?`,
      fr: t => `Pourrais-tu nous aider à faire une lessive ${t} ?`,
      ht: t => `Èske ou ta ka ede nou lave yon chaj rad ${t}?`
    }
  },
  {
    id: 'short-visit',
    label: { en: 'Keep a visit short', es: 'Hacer una visita breve', fr: 'Faire une courte visite', ht: 'Fè yon ti vizit kout' },
    copy: {
      en: t => `Could we keep your visit ${t} short so we have time to rest afterward?`,
      es: t => `¿Podemos hacer que tu visita ${t} sea breve para tener tiempo de descansar después?`,
      fr: t => `Pourrais-tu faire une courte visite ${t} pour qu’on puisse se reposer après ?`,
      ht: t => `Èske w ta ka fè yon ti vizit kout ${t} pou n gen tan repoze apre?`
    }
  },
  {
    id: 'errands',
    label: { en: 'Run an errand', es: 'Hacer un mandado', fr: 'Faire une course', ht: 'Fè yon komisyon' },
    copy: {
      en: t => `Could you pick up a few things from the store for us ${t}?`,
      es: t => `¿Podrías recoger unas cosas de la tienda para nosotros ${t}?`,
      fr: t => `Pourrais-tu nous prendre quelques articles au magasin ${t} ?`,
      ht: t => `Èske ou ta ka achte kèk bagay nan magazen an pou nou ${t}?`
    }
  },
  {
    id: 'tidying',
    label: { en: 'Help tidy up', es: 'Ayudar a ordenar', fr: 'Aider à ranger', ht: 'Ede ranje kay la' },
    copy: {
      en: t => `Could you help us tidy up a little ${t}?`,
      es: t => `¿Podrías ayudarnos a ordenar un poco ${t}?`,
      fr: t => `Pourrais-tu nous aider à ranger un peu ${t} ?`,
      ht: t => `Èske ou ta ka ede nou ranje yon ti kras ${t}?`
    }
  },
  {
    id: 'ride',
    label: { en: 'Ask for a ride', es: 'Pedir que nos lleven', fr: 'Demander un trajet', ht: 'Mande yon woulib' },
    copy: {
      en: t => `Could you give us a ride ${t}? We can work out the details together.`,
      es: t => `¿Podrías llevarnos en auto ${t}? Podemos ponernos de acuerdo en los detalles.`,
      fr: t => `Pourrais-tu nous conduire quelque part ${t} ? On pourra convenir des détails ensemble.`,
      ht: t => `Èske ou ta ka ban nou yon woulib ${t}? Nou ka pale sou detay yo ansanm.`
    }
  },
  {
    id: 'dishes',
    label: { en: 'Help with dishes', es: 'Ayudar con los platos', fr: 'Aider avec la vaisselle', ht: 'Ede lave asyèt' },
    copy: {
      en: t => `Could you help us wash the dishes ${t}?`,
      es: t => `¿Podrías ayudarnos a lavar los platos ${t}?`,
      fr: t => `Pourrais-tu nous aider à faire la vaisselle ${t} ?`,
      ht: t => `Èske ou ta ka ede nou lave asyèt yo ${t}?`
    }
  },
  {
    id: 'snack',
    label: { en: 'Bring a snack', es: 'Traer un refrigerio', fr: 'Apporter une collation', ht: 'Pote yon ti goute' },
    copy: {
      en: t => `Could you bring us a snack ${t}? I can tell you what sounds good.`,
      es: t => `¿Podrías traernos algo de comer ${t}? Te puedo decir qué se nos antoja.`,
      fr: t => `Tu pourrais nous apporter une collation ${t} ? Je te dirai ce qui nous ferait plaisir.`,
      ht: t => `Èske w ka pote yon ti goute pou nou ${t}? M ap di w sa nou ta renmen.`
    }
  },
  {
    id: 'space',
    label: { en: 'Ask for quiet time', es: 'Pedir un momento de calma', fr: 'Demander un moment au calme', ht: 'Mande yon ti tan trankil' },
    copy: {
      en: t => `Could you text instead of calling ${t}? We’ll get back to you when we have a quiet moment.`,
      es: t => `¿Podrías escribirnos en vez de llamar ${t}? Te responderemos cuando tengamos un momento de calma.`,
      fr: t => `Tu pourrais nous envoyer un message au lieu d’appeler ${t} ? On te répondra dès qu’on aura un moment au calme.`,
      ht: t => `Èske w ka voye mesaj olye w rele nou ${t}? N ap reponn ou lè nou jwenn yon ti tan trankil.`
    }
  },
  {
    id: 'encouragement',
    label: { en: 'Send a kind message', es: 'Enviar unas palabras de ánimo', fr: 'Envoyer un mot d’encouragement', ht: 'Voye yon ti mo ankourajman' },
    copy: {
      en: t => `Could you send us a few words of encouragement ${t}? It would mean a lot.`,
      es: t => `¿Podrías enviarnos unas palabras de ánimo ${t}? Significaría mucho para nosotros.`,
      fr: t => `Tu pourrais nous envoyer un petit mot d’encouragement ${t} ? Ça nous ferait vraiment plaisir.`,
      ht: t => `Èske w ka voye kèk pawòl ankourajman pou nou ${t}? Sa t ap fè nou anpil plezi.`
    }
  },
  {
    id: 'check-in',
    label: { en: 'Check in later', es: 'Preguntar cómo estamos', fr: 'Prendre de nos nouvelles', ht: 'Pran nouvèl nou' },
    copy: {
      en: t => `Could you check in by text ${t}? A quick message would help.`,
      es: t => `¿Nos escribirías ${t} para ver cómo estamos? Un mensaje breve nos ayudaría.`,
      fr: t => `Tu pourrais prendre de nos nouvelles par texto ${t} ? Un petit mot nous ferait du bien.`,
      ht: t => `Èske w ka voye yon mesaj pou pran nouvèl nou ${t}? Yon ti mo t ap ede nou.`
    }
  },
  {
    id: 'general',
    label: { en: 'Ask for a hand', es: 'Pedir una mano', fr: 'Demander un coup de main', ht: 'Mande yon koutmen' },
    copy: {
      en: t => `Would you be available to lend a hand ${t}? We can work out the details together.`,
      es: t => `¿Tendrías tiempo para echarnos una mano ${t}? Podemos ponernos de acuerdo sobre los detalles.`,
      fr: t => `Tu aurais un moment pour nous donner un coup de main ${t} ? On peut en parler ensemble.`,
      ht: t => `Èske w ta gen tan ban nou yon koutmen ${t}? Nou ka pale sou detay yo ansanm.`
    }
  }
];

export function requestMessage(requestId, language, timing = 'today') {
  const request = requests.find(item => item.id === requestId);
  const locale = Object.hasOwn(times, language) ? language : 'en';
  const selectedTime = Object.hasOwn(times[locale], timing) ? timing : 'today';
  return request ? request.copy[locale](times[locale][selectedTime]) : '';
}

export const helpRequests = requests.map(({ id, label }) => ({
  id, label,
  message: Object.fromEntries(Object.keys(times).map(locale => [locale, requestMessage(id, locale)]))
}));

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
  for (const value of [action, title]) {
    if (typeof value !== 'string') continue;
    const match = matches.find(([, pattern]) => pattern.test(value));
    if (match) return match[0];
  }
  return 'general';
}
