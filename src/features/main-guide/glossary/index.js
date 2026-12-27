import { generalWarning, keyTermSections, keyTermStructuredContent } from './en.js';
import es from './es.js';
import fr from './fr.js';
import ht from './ht.js';

const terms = { es, fr, ht };

// Keep the five specific warnings separate from the shared one. The timing
// of mood symptoms never qualifies or delays the alert for self-harm.
const labels = {
  es: {
    'Hormones & Neurochemistry': 'Hormonas y neuroquímica',
    'Anatomy & Physiology Terms': 'Anatomía y fisiología',
    'Clinical Safety Terms': 'Seguridad clínica',
    'Emotional & Clinical Language': 'Términos emocionales y clínicos',
    Pregnancy: 'Embarazo',
    'First Trimester': 'Primer trimestre',
    'Labor/Postpartum': 'Trabajo de parto y posparto',
    'Pregnancy/Postpartum': 'Embarazo y posparto',
    'First 24-48 Hours Postpartum': 'Primeras 24 a 48 horas después del parto',
    Labor: 'Trabajo de parto',
    Postpartum: 'Posparto',
    'First 14 Days Postpartum': 'Primeros 14 días después del parto',
    'All Stages': 'Todas las etapas',
    'Immediate Postpartum': 'Posparto inmediato',
    [generalWarning]: 'Comunícate con el equipo de atención si los síntomas son graves, aparecen de repente, persisten o te parecen urgentes.',
    'Mood symptoms beyond 14 days or any self-harm thoughts require immediate clinical follow-up.':
      'Busca atención médica de inmediato si ella piensa en hacerse daño en cualquier momento o si los cambios de ánimo duran más de 14 días.',
    'Headache with vision changes or right upper abdominal pain is an emergency pattern.':
      'Un dolor de cabeza con cambios en la visión o un dolor en la parte superior derecha del abdomen son señales de una emergencia médica.',
    'Soaking one heavy pad in an hour is emergency-level blood loss until proven otherwise.':
      'Si empapa una toalla sanitaria de alta absorción en una hora, considera el sangrado una emergencia médica hasta que se descarte el peligro.',
    'Acute chest pain or gasping in postpartum period is a true emergency.':
      'Después del parto, el dolor agudo de pecho o la dificultad para respirar hasta el punto de jadear son una emergencia médica.',
    'Any suicidal ideation, intrusive harm thoughts, or inability to care for self/baby requires immediate escalation.':
      'Busca ayuda médica de inmediato si ella piensa en suicidarse, tiene pensamientos intrusivos de hacerse daño o hacerle daño al bebé, o no puede cuidarse a sí misma o al bebé.'
  },
  fr: {
    'Hormones & Neurochemistry': 'Hormones et neurochimie',
    'Anatomy & Physiology Terms': 'Anatomie et physiologie',
    'Clinical Safety Terms': 'Sécurité des soins',
    'Emotional & Clinical Language': 'Émotions et vocabulaire médical',
    Pregnancy: 'Grossesse',
    'First Trimester': 'Premier trimestre',
    'Labor/Postpartum': 'Travail et suites de couches',
    'Pregnancy/Postpartum': 'Grossesse et après l’accouchement',
    'First 24-48 Hours Postpartum': 'Les 24 à 48 premières heures après l’accouchement',
    Labor: 'Travail',
    Postpartum: 'Après l’accouchement',
    'First 14 Days Postpartum': 'Les 14 premiers jours après l’accouchement',
    'All Stages': 'Toutes les étapes',
    'Immediate Postpartum': 'Juste après l’accouchement',
    [generalWarning]: 'Contactez l’équipe soignante si les symptômes sont graves, apparaissent soudainement, persistent ou vous semblent urgents.',
    'Mood symptoms beyond 14 days or any self-harm thoughts require immediate clinical follow-up.':
      'Consultez immédiatement un professionnel de santé si elle pense à se faire du mal, à quelque moment que ce soit, ou si ses troubles de l’humeur durent plus de 14 jours.',
    'Headache with vision changes or right upper abdominal pain is an emergency pattern.':
      'Un mal de tête avec des troubles de la vision ou une douleur en haut à droite de l’abdomen signale une urgence médicale.',
    'Soaking one heavy pad in an hour is emergency-level blood loss until proven otherwise.':
      'Si elle imbibe complètement une serviette hygiénique très absorbante en une heure, considérez ce saignement comme une urgence médicale jusqu’à preuve du contraire.',
    'Acute chest pain or gasping in postpartum period is a true emergency.':
      'Après l’accouchement, une douleur aiguë dans la poitrine ou le fait de chercher son souffle constitue une urgence médicale.',
    'Any suicidal ideation, intrusive harm thoughts, or inability to care for self/baby requires immediate escalation.':
      'Demandez immédiatement une aide médicale si elle a des pensées suicidaires, si l’idée de se faire du mal ou de faire du mal au bébé s’impose à elle malgré elle, ou si elle ne peut pas s’occuper d’elle-même ou du bébé.'
  },
  ht: {
    'Hormones & Neurochemistry': 'Òmòn ak sibstans chimik nan sèvo a',
    'Anatomy & Physiology Terms': 'Estrikti kò a ak fason li fonksyone',
    'Clinical Safety Terms': 'Tèm sou sekirite nan swen medikal',
    'Emotional & Clinical Language': 'Mo pou pale de emosyon ak swen medikal',
    Pregnancy: 'Gwosès',
    'First Trimester': 'Premye trimès',
    'Labor/Postpartum': 'Pandan tranche ak apre akouchman',
    'Pregnancy/Postpartum': 'Pandan gwosès ak apre akouchman',
    'First 24-48 Hours Postpartum': 'Premye 24 a 48 èdtan apre akouchman',
    Labor: 'Tranche',
    Postpartum: 'Apre akouchman',
    'First 14 Days Postpartum': 'Premye 14 jou apre akouchman',
    'All Stages': 'Tout etap yo',
    'Immediate Postpartum': 'Tousuit apre akouchman',
    [generalWarning]: 'Kontakte ekip swen an si sentòm yo grav, si yo parèt bridsoukou, si yo pa pase oswa si w santi se yon ijans.',
    'Mood symptoms beyond 14 days or any self-harm thoughts require immediate clinical follow-up.':
      'Chèche swen medikal tousuit si li panse fè tèt li mal, kèlkeswa lè sa rive, oswa si chanjman nan imè li dire plis pase 14 jou.',
    'Headache with vision changes or right upper abdominal pain is an emergency pattern.':
      'Si li gen tèt fè mal ansanm ak chanjman nan vizyon li, oswa si li gen doulè anlè vant li sou bò dwat, se yon ijans medikal.',
    'Soaking one heavy pad in an hour is emergency-level blood loss until proven otherwise.':
      'Si san tranpe yon gwo sèvyèt ijyenik nèt nan inèdtan, konsidere senyen an kòm yon ijans medikal jiskaske ekip swen an konfime pa gen danje.',
    'Acute chest pain or gasping in postpartum period is a true emergency.':
      'Apre akouchman, si li gen yon doulè toudenkou nan pwatrin li oswa l ap goumen pou l respire, se yon ijans medikal.',
    'Any suicidal ideation, intrusive harm thoughts, or inability to care for self/baby requires immediate escalation.':
      'Chèche èd medikal tousuit si li panse touye tèt li, si lide fè tèt li oswa tibebe a mal vin nan tèt li san li pa vle, oswa si li pa kapab pran swen tèt li oswa tibebe a.'
  }
};

// Link both the short tip and the expanded lesson to the same stable term.
// A translation must never be assigned to another term after reordering.
export function glossaryMap(locale) {
  if (!terms[locale]) return {};
  const map = { ...labels[locale] };
  for (const { terms: entries } of keyTermSections) {
    for (const source of entries) {
      const copy = terms[locale][source.term];
      if (!copy) continue;
      for (const field of ['term', 'definition', 'deepDive']) map[source[field]] = copy[field];
      source.partnerTips.forEach((tip, index) => { map[tip] = copy.partnerTips[index]; });
      for (const [field, text] of Object.entries(keyTermStructuredContent[source.term])) {
        map[text] = copy.structured[field];
      }
    }
  }
  return map;
}
