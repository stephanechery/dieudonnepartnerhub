// The lines are labels for handwriting on paper, never response fields.
export const preparationPrompts = {
  en: {
    practice: "Practice together",
    agreement: "Our plan on paper",
    feeding: { situation: "Imagine she has a question about feeding. Ask her:", question: "“Would you like me to write it down so we can ask the care team?”", lines: ["The help she wants", "Who will help with preparation and cleanup"] },
    advocacy: { situation: "Imagine she wants to raise a concern. Ask her:", question: "“Would you like time to speak, or would you like me to help?”", lines: ["What she wants the team to know", "How she wants me to help"] },
    appointment: {
      situation: "Imagine the visit is ending and she still has a question. Ask her:",
      question: "“Would you like a reminder, or would you like me to ask for you?”",
      lines: ["The question she wants to ask first", "Who will follow up and when"],
    },
    birth: {
      situation: "Imagine she changes her mind about who stays in the room. Ask her:",
      question: "“Who would you like here now? Would you like me to tell the team?”",
      lines: ["Who she wants with her", "How she’ll let me know if she wants my help"],
    },
    postpartum: {
      situation: "Imagine someone wants to visit while she’s resting. Ask her ahead of time:",
      question: "“Would you like me to suggest another day or ask them to drop off a meal?”",
      lines: ["What she wants us to tell visitors", "Who will handle messages and when"],
    },
  },
  es: {
    practice: "Practiquen juntos",
    agreement: "Nuestro plan por escrito",
    feeding: { situation: "Imagina que tiene una pregunta sobre cómo alimentar al bebé. Pregúntale:", question: "«¿Quieres que la anote para que podamos preguntarle al equipo de atención?»", lines: ["La ayuda que ella quiere", "Quién ayudará con la preparación y la limpieza"] },
    advocacy: { situation: "Imagina que quiere expresar una preocupación. Pregúntale:", question: "«¿Quieres tiempo para hablar o quieres que te ayude?»", lines: ["Lo que quiere que sepa el equipo", "Cómo quiere que la ayude"] },
    appointment: {
      situation: "Imagina que la consulta está por terminar y ella aún tiene una pregunta. Pregúntale:",
      question: "«¿Quieres que te la recuerde o prefieres que la haga yo por ti?»",
      lines: ["La primera pregunta que quiere hacer", "Quién se encargará del seguimiento y cuándo"],
    },
    birth: {
      situation: "Imagina que cambia de opinión sobre quién se queda en la sala. Pregúntale:",
      question: "«¿A quién quieres aquí ahora? ¿Quieres que se lo diga al equipo?»",
      lines: ["A quién quiere a su lado", "Cómo me avisará si quiere mi ayuda"],
    },
    postpartum: {
      situation: "Imagina que alguien quiere visitarla mientras descansa. Pregúntale con anticipación:",
      question: "«¿Quieres que le proponga otro día o que le pida que nos deje algo de comer?»",
      lines: ["Qué quiere que les digamos a las visitas", "Quién responderá a los mensajes y cuándo"],
    },
  },
  fr: {
    practice: "Entraînez-vous ensemble",
    agreement: "Notre plan par écrit",
    feeding: { situation: "Imaginez qu’elle se pose une question sur l’alimentation du bébé. Demandez-lui :", question: "« Veux-tu que je la note pour qu’on puisse la poser à l’équipe soignante ? »", lines: ["L’aide qu’elle souhaite", "Qui aidera à préparer et à nettoyer"] },
    advocacy: { situation: "Imaginez qu’elle souhaite exprimer une préoccupation. Demandez-lui :", question: "« Veux-tu du temps pour parler ou souhaites-tu mon aide ? »", lines: ["Ce qu’elle veut dire à l’équipe", "Comment elle souhaite que je l’aide"] },
    appointment: {
      situation: "Imaginez que la consultation se termine et qu’elle ait encore une question. Demandez-lui :",
      question: "« Tu veux que je te la rappelle ou que je la pose pour toi ? »",
      lines: ["La question qu’elle veut poser en premier", "Qui assurera le suivi et quand"],
    },
    birth: {
      situation: "Imaginez qu’elle change d’avis sur les personnes présentes en salle de naissance. Demandez-lui :",
      question: "« Qui veux-tu près de toi maintenant ? Veux-tu que je le dise à l’équipe ? »",
      lines: ["Qui elle souhaite avoir à ses côtés", "Comment elle me fera signe si elle veut mon aide"],
    },
    postpartum: {
      situation: "Imaginez que quelqu’un souhaite venir pendant qu’elle se repose. Demandez-lui à l’avance :",
      question: "« Tu veux que je propose un autre jour ou que je demande à cette personne de nous déposer un repas ? »",
      lines: ["Ce qu’elle souhaite qu’on dise aux visiteurs", "Qui répondra aux messages et quand"],
    },
  },
  ht: {
    practice: "Fè pratik ansanm",
    agreement: "Plan nou sou papye",
    feeding: { situation: "Imajine li gen yon kesyon sou fason pou l bay tibebe a manje. Mande l:", question: "“Èske w vle m ekri kesyon an pou n ka poze ekip swen an li?”", lines: ["Èd li vle a", "Kiyès k ap ede ak preparasyon ak netwayaj"] },
    advocacy: { situation: "Imajine li vle pale sou yon enkyetid. Mande l:", question: "“Èske w vle tan pou pale, oswa ou vle m ede w?”", lines: ["Sa li vle ekip la konnen", "Ki jan li vle m ede l"] },
    appointment: {
      situation: "Imajine randevou a prèske fini epi li gen yon kesyon toujou. Mande l:",
      question: "“Èske w vle m fè w sonje kesyon an oswa ou vle m poze l pou ou?”",
      lines: ["Kesyon li vle poze an premye a", "Kiyès k ap fè swivi a e ki lè"],
    },
    birth: {
      situation: "Imajine li chanje lide sou ki moun k ap rete nan sal akouchman an. Mande l:",
      question: "“Kiyès ou vle bò kote w kounye a? Èske w vle m di ekip la sa?”",
      lines: ["Moun li vle bò kote l yo", "Ki jan l ap fè m konnen si li vle èd mwen"],
    },
    postpartum: {
      situation: "Imajine yon moun vle vin wè l pandan l ap repoze l. Mande l davans:",
      question: "“Èske w vle m pwopoze yon lòt jou oswa mande moun nan pote yon ti manje kite pou nou?”",
      lines: ["Sa li vle nou di moun k ap vin wè l yo", "Kiyès k ap reponn mesaj yo e ki lè"],
    },
  },
};
