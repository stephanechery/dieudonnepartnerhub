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
    prenatal: ['Pregnancy', 'Get ready for a visit'],
    labor: ['Labor & delivery', 'Practice comfort measures'],
    postpartum: ['After birth', 'Share the load at home'],
    changeStage: 'Change stage', today: 'What can I do today?',
    previous: 'Previous conversation starter', next: 'Next conversation starter', of: 'of',
    privacy: 'Privacy', match: 'Match Mom with a Doula', newTab: 'Opens in a new tab',
    family: 'Expectant parents smiling at each other on a sofa.',
    listening: 'A partner listens as an expectant mother shares her thoughts.',
    breathing: 'Expectant parents practice breathing together at home.',
    newborn: 'A dad holds their baby while listening to his partner.',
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
    prenatal: ['Embarazo', 'Prepara la próxima cita'],
    labor: ['Trabajo de parto y parto', 'Practica cómo darle alivio'],
    postpartum: ['Después del parto', 'Comparte las tareas de casa'],
    changeStage: 'Cambiar de etapa', today: '¿Qué puedo hacer hoy?',
    previous: 'Pregunta anterior', next: 'Pregunta siguiente', of: 'de',
    privacy: 'Privacidad', match: 'Buscar una doula para mamá', newTab: 'Se abre en una pestaña nueva',
    family: 'Una pareja que espera un bebé se sonríe en el sofá.',
    listening: 'Un hombre escucha mientras su pareja embarazada comparte lo que piensa.',
    breathing: 'Una pareja que espera un bebé practica la respiración en casa.',
    newborn: 'Un papá sostiene a su bebé mientras escucha a su pareja.',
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
    prenatal: ['Grossesse', 'Préparer un rendez-vous'],
    labor: ['Travail et accouchement', 'Apprendre des gestes de confort'],
    postpartum: ['Après la naissance', 'Partager les tâches à la maison'],
    changeStage: 'Changer d’étape', today: 'Que puis-je faire aujourd’hui ?',
    previous: 'Question précédente', next: 'Question suivante', of: 'sur',
    privacy: 'Confidentialité', match: 'Trouver une doula pour maman', newTab: 'Ouvre un nouvel onglet',
    family: 'De futurs parents se sourient sur un canapé.',
    listening: 'Un homme écoute sa compagne enceinte exprimer ses pensées.',
    breathing: 'De futurs parents font des exercices de respiration chez eux.',
    newborn: 'Un papa tient son bébé dans les bras en écoutant sa compagne.',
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
    prenatal: ['Gwosès', 'Prepare pou yon randevou'],
    labor: ['Travay ak akouchman', 'Pratike fason pou soulaje l'],
    postpartum: ['Apre akouchman', 'Pataje travay nan kay la'],
    changeStage: 'Chanje etap', today: 'Kisa m ka fè jodi a?',
    previous: 'Kesyon anvan an', next: 'Kesyon apre a', of: 'sou',
    privacy: 'Konfidansyalite', match: 'Jwenn yon doula pou manman an', newTab: 'Louvri nan yon lòt onglet',
    family: 'De moun k ap tann yon tibebe ap souri youn bay lòt sou yon kanape.',
    listening: 'Yon mesye ap koute patnè li ki ansent k ap di sa li panse.',
    breathing: 'De moun k ap tann yon tibebe ap fè egzèsis respirasyon lakay yo.',
    newborn: 'Yon papa kenbe tibebe yo a nan bra l pandan l ap koute patnè li.',
  },
};
