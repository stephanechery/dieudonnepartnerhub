export const supportStages = ['prenatal', 'labor', 'postpartum'];

const guidePaths = {
  prenatal: '/guide/prenatal',
  labor: '/guide/labor',
  postpartum: '/guide/postpartum',
  homeSetup: '/guide/home-setup',
  keyterms: '/guide/key-terms',
};

export function publicGuidePath(stage) {
  return Object.hasOwn(guidePaths, stage) ? guidePaths[stage] : null;
}

export function publicGuideStage(pathname) {
  const path = pathname.replace(/\/$/, '');
  return Object.keys(guidePaths).find(stage => guidePaths[stage] === path) ?? null;
}

// These labels are rendered directly, outside the learning cards' translation observer.
export const welcomeCopy = {
  en: {
    resume: 'Resume on this device', clear: 'Clear saved place', card: 'Card', homeSetup: 'Home setup',
    home: 'Home', skip: 'Skip to main content', navigation: 'Main navigation', menu: 'Menu',
    orgs: 'Organizations', demo: 'Guided demo', language: 'Language',
    light: 'Switch to light mode', dark: 'Switch to dark mode',
    title: 'Be the support', accent: 'she needs.',
    intro: 'Practical guides and training for dads and support people, from pregnancy through recovery.',
    enter: 'Enter Partner Hub', explore: 'Explore the guide',
    continueGuide: 'Continue your guide', stageQuestion: 'Where are you now?',
    continuePlan: 'Continue today’s plan',
    prenatal: ['Pregnancy', 'Plan questions for a visit'],
    labor: ['Labor & delivery', 'Ask what feels comfortable'],
    postpartum: ['After birth', 'Take on a task at home'],
    changeStage: 'Change stage', today: 'What can I do today?',
    previous: 'Previous conversation starter', next: 'Next conversation starter', of: 'of',
    privacy: 'Privacy', match: 'Match Mom with a Doula', newTab: 'Opens in a new tab',
    family: 'Expectant parents lean together under a flowering tree.',
    listening: 'A couple looks at ultrasound pictures together.',
    breathing: 'Expectant parents smile at each other on a sofa.',
    newborn: 'Two parents lean over their newborn together.',
  },
  es: {
    resume: 'Continuar en este dispositivo', clear: 'Borrar el marcador', card: 'Tarjeta', homeSetup: 'Preparar la casa',
    home: 'Inicio', skip: 'Saltar al contenido principal', navigation: 'Navegación principal', menu: 'Menú',
    orgs: 'Organizaciones', demo: 'Demo guiada', language: 'Idioma',
    light: 'Cambiar al modo claro', dark: 'Cambiar al modo oscuro',
    title: 'Dale el apoyo', accent: 'que necesita.',
    intro: 'Guías prácticas y capacitación para papás y acompañantes, desde el embarazo hasta la recuperación.',
    enter: 'Entrar a Partner Hub', explore: 'Explorar la guía',
    continueGuide: 'Continuar la guía', stageQuestion: '¿En qué etapa están?',
    continuePlan: 'Continuar el plan de hoy',
    prenatal: ['Embarazo', 'Prepara preguntas para la cita'],
    labor: ['Trabajo de parto y parto', 'Pregunta qué la hace sentir cómoda'],
    postpartum: ['Después del parto', 'Hazte cargo de una tarea en casa'],
    changeStage: 'Cambiar de etapa', today: '¿Qué puedo hacer hoy?',
    previous: 'Pregunta anterior', next: 'Pregunta siguiente', of: 'de',
    privacy: 'Privacidad', match: 'Buscar una doula para mamá', newTab: 'Se abre en una pestaña nueva',
    family: 'Una pareja que espera un bebé se acerca bajo un árbol en flor.',
    listening: 'Una pareja mira las imágenes de una ecografía.',
    breathing: 'Una pareja que espera un bebé se sonríe en el sofá.',
    newborn: 'Dos padres se inclinan sobre su bebé recién nacido.',
  },
  fr: {
    resume: 'Reprendre sur cet appareil', clear: 'Effacer le signet', card: 'Carte', homeSetup: 'Préparation de la maison',
    home: 'Accueil', skip: 'Aller au contenu principal', navigation: 'Navigation principale', menu: 'Menu',
    orgs: 'Organisations', demo: 'Démo guidée', language: 'Langue',
    light: 'Passer en mode clair', dark: 'Passer en mode sombre',
    title: 'Offrez le soutien', accent: 'dont elle a besoin.',
    intro: 'Des guides pratiques et des formations pour les papas et les proches, de la grossesse au rétablissement.',
    enter: 'Accéder à Partner Hub', explore: 'Explorer le guide',
    continueGuide: 'Reprendre le guide', stageQuestion: 'Où en êtes-vous ?',
    continuePlan: 'Reprendre le plan du jour',
    prenatal: ['Grossesse', 'Préparez des questions pour le rendez-vous'],
    labor: ['Travail et accouchement', 'Demandez-lui ce qui la met à l’aise'],
    postpartum: ['Après la naissance', 'Prenez en charge une tâche à la maison'],
    changeStage: 'Changer d’étape', today: 'Que puis-je faire aujourd’hui ?',
    previous: 'Question précédente', next: 'Question suivante', of: 'sur',
    privacy: 'Confidentialité', match: 'Trouver une doula pour maman', newTab: 'Ouvre un nouvel onglet',
    family: 'De futurs parents se rapprochent sous un arbre en fleurs.',
    listening: 'Un couple regarde des images d’échographie.',
    breathing: 'De futurs parents se sourient sur un canapé.',
    newborn: 'Deux parents se penchent sur leur nouveau-né.',
  },
  ht: {
    resume: 'Kontinye sou aparèy sa a', clear: 'Efase makè a', card: 'Kat', homeSetup: 'Prepare kay la',
    home: 'Akèy', skip: 'Ale nan kontni prensipal la', navigation: 'Navigasyon prensipal', menu: 'Meni',
    orgs: 'Òganizasyon', demo: 'Demo gide', language: 'Lang',
    light: 'Chanje pou mòd klè', dark: 'Chanje pou mòd fonse',
    title: 'Ba li sipò', accent: 'li bezwen an.',
    intro: 'Gid pratik ak fòmasyon pou papa ak moun k ap bay sipò, depi nan gwosès la jouk manman an refè.',
    enter: 'Antre nan Partner Hub', explore: 'Eksplore gid la',
    continueGuide: 'Kontinye gid la', stageQuestion: 'Nan ki etap nou ye?',
    continuePlan: 'Kontinye plan jodi a',
    prenatal: ['Gwosès', 'Prepare kesyon pou randevou a'],
    labor: ['Travay ak akouchman', 'Mande l kisa ki fè l santi l alèz'],
    postpartum: ['Apre akouchman', 'Pran yon travay nan kay la'],
    changeStage: 'Chanje etap', today: 'Kisa m ka fè jodi a?',
    previous: 'Kesyon anvan an', next: 'Kesyon apre a', of: 'sou',
    privacy: 'Konfidansyalite', match: 'Jwenn yon doula pou manman an', newTab: 'Louvri nan yon lòt onglet',
    family: 'De moun k ap tann yon tibebe apiye youn sou lòt anba yon pyebwa ki gen flè.',
    listening: 'Yon koup ap gade foto sonografi ansanm.',
    breathing: 'De moun k ap tann yon tibebe ap souri youn bay lòt sou yon kanape.',
    newborn: 'De paran panche sou tibebe yo ki fèk fèt.',
  },
};
