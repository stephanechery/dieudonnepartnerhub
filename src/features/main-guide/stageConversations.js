export const stageConversations = {
  en: {
    prenatal: {
      intro: 'Try a real conversation starter before your next appointment.',
      prompts: [
        { question: 'What would you like me to ask at the visit?', tip: 'Give her time to answer. Offer to write down her questions.' },
        { question: 'What would help you feel comfortable at the visit?', tip: 'Listen to her preferences and ask how you can help.' },
        { question: 'What would you like us to prepare together?', tip: 'Let her choose what feels useful and share the work.' },
      ],
    },
    labor: {
      intro: 'Talk about how she would like you to support her.',
      prompts: [
        { question: 'What helps you feel comfortable right now?', tip: 'Offer choices and follow her lead if she changes her mind.' },
        { question: 'Would you like me to stay close or give you some space?', tip: 'Check in gently and respect her answer.' },
        { question: 'Would you like me to speak up for you?', tip: 'Ask what she wants you to say and speak only if she asks.' },
      ],
    },
    postpartum: {
      intro: 'Make room to talk about what support feels useful.',
      prompts: [
        { question: 'What would make today a little easier for you?', tip: 'Listen first and offer to take on a task she chooses.' },
        { question: 'How would you like to handle visitors?', tip: 'Follow her preferences and help communicate them.' },
        { question: 'What kind of time together would feel good to you?', tip: 'Let her choose whether she wants company or quiet.' },
      ],
    },
  },
  es: {
    prenatal: {
      intro: 'Prueba una pregunta para conversar antes de la próxima cita.',
      prompts: [
        { question: '¿Qué te gustaría que preguntara en la cita?', tip: 'Dale tiempo para responder. Ofrécete a anotar sus preguntas.' },
        { question: '¿Qué te ayudaría a sentirte cómoda en la cita?', tip: 'Escucha sus preferencias y pregunta cómo puedes ayudar.' },
        { question: '¿Qué te gustaría que preparáramos juntos?', tip: 'Deja que elija lo que le sea útil y compartan el trabajo.' },
      ],
    },
    labor: {
      intro: 'Conversen sobre cómo le gustaría que la apoyaras.',
      prompts: [
        { question: '¿Qué te ayuda a sentirte cómoda ahora?', tip: 'Ofrece opciones y sigue su iniciativa si cambia de opinión.' },
        { question: '¿Prefieres que me quede cerca o que te dé espacio?', tip: 'Pregúntale con calma y respeta su respuesta.' },
        { question: '¿Quieres que hable por ti?', tip: 'Pregunta qué quiere que digas y habla solo si te lo pide.' },
      ],
    },
    postpartum: {
      intro: 'Dediquen un momento a hablar del apoyo que le sirve.',
      prompts: [
        { question: '¿Qué haría que hoy fuera un poco más fácil para ti?', tip: 'Escucha primero y ofrécete a hacer una tarea que ella elija.' },
        { question: '¿Cómo te gustaría manejar las visitas?', tip: 'Respeta sus preferencias y ayuda a comunicarlas.' },
        { question: '¿Cómo te gustaría que pasáramos tiempo juntos?', tip: 'Deja que elija si quiere compañía o tranquilidad.' },
      ],
    },
  },
  fr: {
    prenatal: {
      intro: 'Essayez une question avant le prochain rendez-vous.',
      prompts: [
        { question: 'Que veux-tu que je demande au rendez-vous ?', tip: 'Laissez-lui le temps de répondre. Proposez de noter ses questions.' },
        { question: 'Que faudrait-il pour que tu sois à l’aise au rendez-vous ?', tip: 'Écoutez ses préférences et demandez comment aider.' },
        { question: 'Qu’aimerais-tu que nous préparions ensemble ?', tip: 'Laissez-la choisir ce qui lui serait utile et partagez les tâches.' },
      ],
    },
    labor: {
      intro: 'Parlez de la façon dont elle aimerait être soutenue.',
      prompts: [
        { question: 'Qu’est-ce qui t’aide à être à l’aise en ce moment ?', tip: 'Proposez des choix et suivez son souhait si elle change d’avis.' },
        { question: 'Tu préfères que je reste près de toi ou que je te laisse de l’espace ?', tip: 'Demandez-lui doucement et respectez sa réponse.' },
        { question: 'Veux-tu que je parle pour toi ?', tip: 'Demandez ce qu’elle veut dire et parlez seulement si elle le demande.' },
      ],
    },
    postpartum: {
      intro: 'Prenez le temps de parler du soutien qui lui serait utile.',
      prompts: [
        { question: 'Qu’est-ce qui rendrait ta journée un peu plus facile ?', tip: 'Écoutez d’abord et proposez de faire une tâche de son choix.' },
        { question: 'Comment aimerais-tu organiser les visites ?', tip: 'Respectez ses préférences et aidez à les communiquer.' },
        { question: 'Quel moment ensemble te ferait du bien ?', tip: 'Laissez-la choisir entre de la compagnie et du calme.' },
      ],
    },
  },
  ht: {
    prenatal: {
      intro: 'Eseye yon kesyon pou kòmanse pale anvan pwochen randevou a.',
      prompts: [
        { question: 'Kisa ou ta renmen mwen mande nan randevou a?', tip: 'Ba li tan pou l reponn. Ofri pou w ekri kesyon li yo.' },
        { question: 'Kisa ki t ap ede w santi w alèz nan randevou a?', tip: 'Koute sa li pito epi mande kijan ou ka ede.' },
        { question: 'Kisa ou ta renmen nou prepare ansanm?', tip: 'Kite l chwazi sa ki itil pou li epi pataje travay la.' },
      ],
    },
    labor: {
      intro: 'Pale sou fason li ta renmen ou soutni li.',
      prompts: [
        { question: 'Kisa ki ede w santi w alèz kounye a?', tip: 'Ofri chwa epi suiv sa li vle si li chanje lide.' },
        { question: 'Ou vle mwen rete bò kote w oswa ba w espas?', tip: 'Mande l dousman epi respekte repons li.' },
        { question: 'Ou ta renmen mwen pale pou ou?', tip: 'Mande l sa li vle ou di, epi pale sèlman si li mande w.' },
      ],
    },
    postpartum: {
      intro: 'Pran tan pou pale sou sipò ki t ap itil li.',
      prompts: [
        { question: 'Kisa ki t ap fè jounen an yon ti jan pi fasil pou ou?', tip: 'Koute anvan, epi ofri pou w fè yon travay li chwazi.' },
        { question: 'Kijan ou ta renmen jere vizit yo?', tip: 'Respekte sa li pito epi ede l fè lòt moun konnen.' },
        { question: 'Ki kalite moman ansanm ki t ap fè w byen?', tip: 'Kite l chwazi si li vle konpayi oswa trankilite.' },
      ],
    },
  },
};
