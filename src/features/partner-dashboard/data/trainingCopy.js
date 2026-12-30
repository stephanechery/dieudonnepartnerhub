import { entryText } from "./entryCopy.js";

// UI copy only. Course titles, outcomes and lesson descriptions use the course dictionaries.
export const trainingCopy = {
  "Your modules": ["Tus módulos", "Vos modules", "Modil ou yo"],
  "All modules": ["Todos los módulos", "Tous les modules", "Tout modil yo"],
  "Open module": ["Abrir módulo", "Ouvrir le module", "Louvri modil la"],
  "Review module": ["Repasar módulo", "Revoir le module", "Revize modil la"],
  "Review": ["Repasar", "Revoir", "Revize"],
  "Complete": ["Completado", "Terminé", "Fini"],
  "Lessons completed": ["Lecciones completadas", "Leçons terminées", "Leson ou fini"],
  "Finish the previous lesson to unlock this one.": ["Completa la lección anterior para abrir esta.", "Terminez la leçon précédente pour débloquer celle-ci.", "Fini leson anvan an pou w ka louvri leson sa a."],
  "Quiz average": ["Promedio de pruebas", "Moyenne aux quiz", "Mwayèn egzamen yo"],
  "Quiz": ["Prueba", "Quiz", "Egzamen"],
  "Recently completed": ["Completadas recientemente", "Leçons terminées récemment", "Leson ou fèk fini"],
  "Your completed lessons will appear here.": ["Aquí verás las lecciones que completes.", "Vous retrouverez ici les leçons terminées.", "W ap jwenn leson ou fini yo isit la."],
  "Practice with a guide": ["Practica con una guía", "S’exercer avec un guide", "Pratike ak yon gid"],
  "Module": ["Módulo", "Module", "Modil"],
  "Lesson": ["Lección", "Leçon", "Leson"],
  "Lessons": ["Lecciones", "Leçons", "Leson"],
  "Up next": ["A continuación", "À suivre", "Pwochen leson"],
  "Locked": ["Bloqueada", "Verrouillée", "Fèmen"],
  "Responses saved": ["Respuestas guardadas", "Réponses enregistrées", "Repons yo anrejistre"],
};

export function trainingText(language, key) {
  return trainingCopy[key]?.[{ es: 0, fr: 1, ht: 2 }[language]] ?? entryText(language, key);
}

export function prerequisite(language, title) {
  switch (language) {
    case "es": return "Completa «" + title + "» para abrir este módulo.";
    case "fr": return "Terminez « " + title + " » pour ouvrir ce module.";
    case "ht": return "Fini « " + title + " » pou w ka ouvri modil sa a.";
    default: return "Finish " + title + " to unlock.";
  }
}
