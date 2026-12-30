export const stageConversations = {
  en: {
    prenatal: {
      intro: 'Try a real conversation starter before your next appointment.',
      prompts: [
        { action: 'Prepare questions', question: 'What would you like me to ask at the visit?', tip: 'Give her time to answer. Offer to write down her questions.' },
        { action: 'Plan for privacy', question: 'What would help you feel comfortable at the visit?', tip: 'Listen to her preferences and ask how you can help.' },
        { action: 'Prepare the home', question: 'What would you like us to prepare together?', tip: 'Let her choose what feels useful and share the work.' },
      ],
    },
    labor: {
      intro: 'Talk about how she would like you to support her.',
      prompts: [
        { action: 'Find words of encouragement', question: 'What helps you feel comfortable right now?', tip: 'Offer choices and follow her lead if she changes her mind.' },
        { action: 'Create a calm space', question: 'Would you like me to stay close or give you some space?', tip: 'Check in gently and respect her answer.' },
        { action: 'See questions for the care team', question: 'Would you like me to speak up for you?', tip: 'Ask what she wants you to say and speak only if she asks.' },
      ],
    },
    postpartum: {
      intro: 'Make room to talk about what support feels useful.',
      prompts: [
        { action: 'Plan help at home', question: 'What would make today a little easier for you?', tip: 'Listen first and offer to take on a task she chooses.' },
        { action: 'Explore visitor boundaries', question: 'How would you like to handle visitors?', tip: 'Follow her preferences and help communicate them.' },
        { action: 'Set up a quiet space', question: 'What kind of time together would feel good to you?', tip: 'Let her choose whether she wants company or quiet.' },
      ],
    },
  },
  es: {
    prenatal: {
      intro: 'Prueba una pregunta para conversar antes de la próxima cita.',
      prompts: [
        { action: 'Preparar preguntas', question: '¿Qué te gustaría que preguntara en la cita?', tip: 'Dale tiempo para responder. Ofrécete a anotar sus preguntas.' },
        { action: 'Pedir un momento en privado', question: '¿Qué te ayudaría a sentirte cómoda en la cita?', tip: 'Escucha sus preferencias y pregunta cómo puedes ayudar.' },
        { action: 'Preparar la casa', question: '¿Qué te gustaría que preparáramos juntos?', tip: 'Deja que elija lo que le sea útil y compartan el trabajo.' },
      ],
    },
    labor: {
      intro: 'Conversen sobre cómo le gustaría que la apoyaras.',
      prompts: [
        { action: 'Ver frases de ánimo', question: '¿Qué te ayuda a sentirte cómoda ahora?', tip: 'Ofrece opciones y sigue su iniciativa si cambia de opinión.' },
        { action: 'Crear un espacio tranquilo', question: '¿Prefieres que me quede cerca o que te dé espacio?', tip: 'Pregúntale con calma y respeta su respuesta.' },
        { action: 'Ver preguntas para el equipo médico', question: '¿Quieres que hable por ti?', tip: 'Pregunta qué quiere que digas y habla solo si te lo pide.' },
      ],
    },
    postpartum: {
      intro: 'Dediquen un momento a hablar del apoyo que le sirve.',
      prompts: [
        { action: 'Planear la ayuda en casa', question: '¿Qué haría que hoy fuera un poco más fácil para ti?', tip: 'Escucha primero y ofrécete a hacer una tarea que ella elija.' },
        { action: 'Poner límites a las visitas', question: '¿Cómo te gustaría manejar las visitas?', tip: 'Respeta sus preferencias y ayuda a comunicarlas.' },
        { action: 'Preparar un rincón tranquilo', question: '¿Cómo te gustaría que pasáramos tiempo juntos?', tip: 'Deja que elija si quiere compañía o tranquilidad.' },
      ],
    },
  },
  fr: {
    prenatal: {
      intro: 'Essayez une question avant le prochain rendez-vous.',
      prompts: [
        { action: 'Préparer les questions', question: 'Que veux-tu que je demande au rendez-vous ?', tip: 'Laissez-lui le temps de répondre. Proposez de noter ses questions.' },
        { action: 'Prévoir un moment en privé', question: 'Que faudrait-il pour que tu sois à l’aise au rendez-vous ?', tip: 'Écoutez ses préférences et demandez comment aider.' },
        { action: 'Préparer la maison', question: 'Qu’aimerais-tu que nous préparions ensemble ?', tip: 'Laissez-la choisir ce qui lui serait utile et partagez les tâches.' },
      ],
    },
    labor: {
      intro: 'Parlez de la façon dont elle aimerait être soutenue.',
      prompts: [
        { action: 'Trouver les mots pour l’encourager', question: 'Qu’est-ce qui t’aide à être à l’aise en ce moment ?', tip: 'Proposez des choix et suivez son souhait si elle change d’avis.' },
        { action: 'Créer un espace calme', question: 'Tu préfères que je reste près de toi ou que je te laisse de l’espace ?', tip: 'Demandez-lui doucement et respectez sa réponse.' },
        { action: 'Voir les questions à poser à l’équipe', question: 'Veux-tu que je parle pour toi ?', tip: 'Demandez-lui ce qu’elle veut que vous disiez et ne parlez que si elle vous le demande.' },
      ],
    },
    postpartum: {
      intro: 'Prenez le temps de parler du soutien qui lui serait utile.',
      prompts: [
        { action: 'Organiser l’aide à la maison', question: 'Qu’est-ce qui rendrait ta journée un peu plus facile ?', tip: 'Écoutez d’abord et proposez de faire une tâche de son choix.' },
        { action: 'Fixer des limites aux visites', question: 'Comment aimerais-tu organiser les visites ?', tip: 'Respectez ses préférences et aidez à les communiquer.' },
        { action: 'Aménager un coin calme', question: 'Quel moment ensemble te ferait du bien ?', tip: 'Laissez-la choisir entre de la compagnie et du calme.' },
      ],
    },
  },
  ht: {
    prenatal: {
      intro: 'Eseye yon kesyon pou kòmanse pale anvan pwochen randevou a.',
      prompts: [
        { action: 'Prepare kesyon yo', question: 'Kisa ou ta renmen mwen mande nan randevou a?', tip: 'Ba li tan pou l reponn. Ofri pou w ekri kesyon li yo.' },
        { action: 'Mande yon ti tan an prive', question: 'Kisa ki t ap ede w santi w alèz nan randevou a?', tip: 'Koute sa li pito epi mande kijan ou ka ede.' },
        { action: 'Prepare kay la', question: 'Kisa ou ta renmen nou prepare ansanm?', tip: 'Kite l chwazi sa ki itil pou li epi pataje travay la.' },
      ],
    },
    labor: {
      intro: 'Pale sou fason li ta renmen ou soutni li.',
      prompts: [
        { action: 'Jwenn pawòl ankourajman', question: 'Kisa ki ede w santi w alèz kounye a?', tip: 'Ofri chwa epi suiv sa li vle si li chanje lide.' },
        { action: 'Kreye yon espas ki kalm', question: 'Ou vle mwen rete bò kote w oswa ba w espas?', tip: 'Mande l dousman epi respekte repons li.' },
        { action: 'Gade kesyon pou ekip swen an', question: 'Ou ta renmen mwen pale pou ou?', tip: 'Mande l sa li vle ou di, epi pale sèlman si li mande w.' },
      ],
    },
    postpartum: {
      intro: 'Pran tan pou pale sou sipò ki t ap itil li.',
      prompts: [
        { action: 'Planifye èd nan kay la', question: 'Kisa ki t ap fè jounen an yon ti jan pi fasil pou ou?', tip: 'Koute anvan, epi ofri pou w fè yon travay li chwazi.' },
        { action: 'Mete limit sou vizit yo', question: 'Kijan ou ta renmen jere vizit yo?', tip: 'Respekte sa li pito epi ede l fè lòt moun konnen.' },
        { action: 'Prepare yon kwen trankil', question: 'Ki kalite moman ansanm ki t ap fè w byen?', tip: 'Kite l chwazi si li vle konpayi oswa trankilite.' },
      ],
    },
  },
};
