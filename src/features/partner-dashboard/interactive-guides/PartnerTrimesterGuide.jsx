import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";



const UI = {
  en:{ title:"Your Role, Trimester by Trimester", subtitle:"A Partner's Complete Pregnancy Guide",
       tagline:"8 Sections · Partner Education", discussion:"Reflect Together",
       action:"Take Action", avoid:"What to Avoid", tip:"Partner Tip",
       dark_mode:"Dark", light_mode:"Light",
       disclaimer:"Dieudonne Partner Hub · Created by and Researched by Chery Talent Management Agency" },
  es:{ title:"Tu Rol, Trimestre por Trimestre", subtitle:"La Guía Completa del Embarazo para Parejas",
       tagline:"8 Secciones · Educación para Parejas", discussion:"Reflexionen Juntos",
       action:"Toma Acción", avoid:"Qué Evitar", tip:"Consejo para la Pareja",
       dark_mode:"Oscuro", light_mode:"Claro",
       disclaimer:"Dieudonne Partner Hub · Creado e Investigado por Chery Talent Management Agency" },
  ht:{ title:"Wòl Ou, Trimès pa Trimès", subtitle:"Gid Konplè Gwosès pou Patnè",
       tagline:"8 Seksyon · Edikasyon Patnè", discussion:"Reflechi Ansanm",
       action:"Pran Aksyon", avoid:"Sa Pou Evite", tip:"Konsèy pou Patnè",
       dark_mode:"Nwa", light_mode:"Klè",
       disclaimer:"Dieudonne Partner Hub · Kreye pa ak Rechèch pa Chery Talent Management Agency" },
  fr:{ title:"Votre Rôle, Trimestre par Trimestre", subtitle:"Le Guide Complet de la Grossesse pour les Partenaires",
       tagline:"8 Sections · Éducation des Partenaires", discussion:"Réfléchissez Ensemble",
       action:"Passez à l'Action", avoid:"Ce qu'il faut Éviter", tip:"Conseil pour le Partenaire",
       dark_mode:"Sombre", light_mode:"Clair",
       disclaimer:"Dieudonne Partner Hub · Créé et Recherché par Chery Talent Management Agency" },
};

const NAV = {
  en:["Why You Matter","First Trimester","Second Trimester","Third Trimester","Labor Prep","At the Hospital","Common Mistakes","Partner Wellness"],
  es:["Por Qué Importas","Primer Trimestre","Segundo Trimestre","Tercer Trimestre","Preparación para el Parto","En el Hospital","Errores Comunes","Bienestar de la Pareja"],
  ht:["Poukisa Ou Enpòtan","Premye Trimès","Dezyèm Trimès","Twazyèm Trimès","Preparasyon pou tranche","Nan Lopital","Erè Kouran","Byennèt Patnè"],
  fr:["Pourquoi Vous Comptez","Premier Trimestre","Deuxième Trimestre","Troisième Trimestre","Préparation à l'Accouchement","À l'Hôpital","Erreurs Courantes","Bien-être du Partenaire"],
};
// Urgent signs: https://www.cdc.gov/hearher/maternal-warning-signs/index.html
// Before term: https://www.cdc.gov/maternal-infant-health/preterm-birth/
const warningCopy = {
  en: {title:"Seek medical care right away",signs:"Do not wait for the next appointment if she has trouble breathing, a severe or worsening headache, vision changes, extreme swelling of the hands or face, severe belly pain, heavy vomiting that keeps her from drinking, or sudden overwhelming tiredness.",action:"If fluid leaks, bleeding is more than spotting or the baby’s usual movements slow or stop, get care immediately. Do not wait to time contractions."},
  es: {title:"Busquen atención médica de inmediato",signs:"No esperen a la próxima cita si tiene dificultad para respirar, dolor de cabeza intenso o que empeora, cambios en la visión, hinchazón extrema de las manos o la cara, dolor abdominal intenso, vómitos que le impiden beber o cansancio repentino y abrumador.",action:"Si pierde líquido, sangra más que unas manchas o el bebé se mueve menos de lo habitual o deja de moverse, busquen atención de inmediato. No esperen a medir las contracciones."},
  ht: {title:"Chèche swen medikal tousuit",signs:"Pa tann pwochen randevou a si li gen difikilte pou l respire, gwo maltèt oswa maltèt k ap vin pi mal, chanjman nan vizyon, men oswa figi ki anfle anpil, gwo doulè nan vant, vomisman ki anpeche l bwè oswa gwo fatig ki pran l bridsoukou.",action:"Si l ap pèdi likid, si l ap senyen plis pase kèk ti tach san, oswa si tibebe a bouje mwens pase jan l konn bouje a oubyen li sispann bouje, chèche swen tousuit. Pa tann pou n mezire kontraksyon yo."},
  fr: {title:"Consultez immédiatement",signs:"N’attendez pas le prochain rendez-vous en cas de difficulté à respirer, de mal de tête intense ou qui s’aggrave, de troubles de la vue, de gonflement important des mains ou du visage, de forte douleur abdominale, de vomissements qui l’empêchent de boire ou d’épuisement soudain.",action:"Si elle perd du liquide, si les saignements dépassent quelques traces ou si le bébé bouge moins que d’habitude ou ne bouge plus, consultez immédiatement. N’attendez pas de chronométrer les contractions."},
};
const priorityLabels = {
  en:{essential:"Essential",high:"High priority",practical:"Practical"},
  es:{essential:"Esencial",high:"Prioridad alta",practical:"Práctico"},
  fr:{essential:"Essentiel",high:"Prioritaire",practical:"Pratique"},
  ht:{essential:"Nesesè",high:"Priyorite",practical:"Pratik"},
};

const DATA = {
  why:{
    en:{
      title:"Why Your Presence Changes Everything",
      core:"You don’t need all the answers. Ask what support looks like to her and follow through on one thing today.",
      what_she_needs:["To feel like you are going through this with her  -  not watching from the sideline","To know you have read something, learned something, asked a question","To not have to manage your emotions about the pregnancy on top of her own","For practical help, not just offers of help that she has to direct","To be asked how she feels  -  and for you to actually listen to the answer","To feel chosen and supported even when pregnancy makes her feel unlike herself"],
      honest:"You may feel left out when visits focus on changes in her body. Ask which visits she’d like you to join and what you can learn together.",
      discussion:"When did you first realize this pregnancy was real for you? What do you want her to know about how you feel? What worries you most about the next several months?",
      tips:[
        {title:"Stress",text:"Listen to what worries her. Ask whether she wants ideas or just company.",color:"green"},
        {title:"Feeding",text:"Learn about the feeding options she wants to consider. Support her choice.",color:"teal"},
        {title:"Mood",text:"Make time to check in after the birth and help her reach her care team if she wants support.",color:"blue"},
        {title:"Bonding",text:"After birth, try holding or soothing the baby when they’re ready.",color:"gold"},
      ],
    },
    es:{
      title:"Por Qué Tu Presencia Cambia Todo",
      core:"No necesitas tener todas las respuestas. Pregúntale qué apoyo le gustaría recibir y encárgate hoy de algo que le sirva.",
      what_she_needs:["Sentir que estás pasando por esto con ella","Saber que has leído algo, aprendido algo, hecho una pregunta","No tener que gestionar tus emociones sobre el embarazo además de las suyas","Ayuda práctica, no solo ofertas de ayuda que ella tenga que dirigir","Que le preguntes cómo se siente  -  y que realmente escuches la respuesta","Sentir que estás a su lado incluso cuando no se siente como siempre"],
      honest:"Es posible que te sientas al margen cuando las consultas se centran en los cambios de su cuerpo. Pregúntale a qué citas quiere que la acompañes y qué pueden aprender juntos.",
      discussion:"¿Cuándo te diste cuenta por primera vez de que este embarazo era real para ti? ¿Qué quieres que ella sepa sobre cómo te sientes? ¿Qué te preocupa más de los próximos meses?",
      tips:[
        {title:"Estrés",text:"Escucha lo que le preocupa. Pregúntale si quiere ideas o solo compañía.",color:"green"},
        {title:"Alimentación",text:"Infórmate sobre las opciones que le interesan para alimentar al bebé y respeta su decisión.",color:"teal"},
        {title:"Ánimo",text:"Después del parto, pregúntale cómo se siente. Ayúdala a contactar al equipo de salud si quiere apoyo.",color:"blue"},
        {title:"Vínculo",text:"Después del nacimiento, cuando sea buen momento, prueba a sostener o calmar al bebé.",color:"gold"},
      ],
    },
    ht:{
      title:"Poukisa Prezans Ou Chanje Tout",
      core:"Ou pa bezwen gen tout repons yo. Mande l ki sipò li ta renmen jwenn epi fè yon bagay pou ede l jodi a.",
      what_she_needs:["Santi w ap viv eksperyans sa a avè l","Konnen ou pran tan pou w li, aprann epi poze kesyon","Pa oblije jere santiman w anplis santiman pa l","Jwenn èd san li pa bezwen òganize tout bagay pou ou","Pou w mande l kijan li santi l epi koute repons li","Santi w bò kote l menm lè li pa santi l jan li konn ye a"],
      honest:"Ou ka santi w sou kote lè tout vizit la konsantre sou chanjman nan kò li. Mande l nan ki vizit li vle w akonpaye l ak sa nou ka aprann ansanm.",
      discussion:"Ki lè ou te reyalize premye fwa gwosès sa a te reyèl pou ou? Kisa ou vle li konnen sou kijan ou santi ou? Ki sa ki pi enkyete w pou mwa k ap vini yo?",
      tips:[
        {title:"Estrès",text:"Koute sa k ap trakase l. Mande l si li vle kèk lide oswa si li jis vle w rete bò kote l.",color:"green"},
        {title:"Manje",text:"Aprann ki jan li ta renmen bay tibebe a manje. Respekte chwa li.",color:"teal"},
        {title:"Santiman",text:"Apre akouchman an, mande l kijan li santi l. Ede l kontakte ekip swen an si li vle sipò.",color:"blue"},
        {title:"Lyen",text:"Apre akouchman an, lè moman an bon, ou ka pran tibebe a nan bra w oswa konsole l.",color:"gold"},
      ],
    },
    fr:{
      title:"Pourquoi Votre Présence Change Tout",
      core:"Vous n’avez pas besoin d’avoir toutes les réponses. Demandez-lui ce qui lui ferait du bien et faites une chose concrète pour elle aujourd’hui.",
      what_she_needs:["Sentir que vous traversez cela avec elle","Savoir que vous avez lu quelque chose, appris quelque chose, posé une question","Ne pas avoir à gérer vos émotions sur la grossesse en plus des siennes","De l'aide pratique, pas seulement des offres d'aide qu'elle doit diriger","Qu'on lui demande comment elle se sent  -  et que vous écoutiez vraiment","Se sentir soutenue même lorsqu’elle ne se reconnaît plus tout à fait"],
      honest:"Vous pouvez vous sentir à l’écart quand les consultations portent sur les changements de son corps. Demandez-lui à quelles visites elle aimerait que vous l’accompagniez et ce que vous pourriez apprendre ensemble.",
      discussion:"Quand avez-vous réalisé pour la première fois que cette grossesse était réelle pour vous? Qu'est-ce que vous voulez qu'elle sache sur ce que vous ressentez? Qu’est-ce qui vous inquiète le plus pour les prochains mois ?",
      tips:[
        {title:"Stress",text:"Écoutez ce qui la préoccupe. Demandez-lui si elle souhaite des idées ou simplement de la compagnie.",color:"green"},
        {title:"Alimentation",text:"Renseignez-vous sur les façons de nourrir le bébé qu’elle envisage. Respectez son choix.",color:"teal"},
        {title:"Moral",text:"Après la naissance, prenez de ses nouvelles. Si elle souhaite du soutien, aidez-la à joindre son équipe soignante.",color:"blue"},
        {title:"Lien",text:"Après la naissance, quand le moment s’y prête, prenez le bébé dans vos bras ou essayez de l’apaiser.",color:"gold"},
      ],
    },
  },

  t1:{
    en:{
      title:"First Trimester: Weeks 1-13",
      what_shes_going_through:"Hormones, including estrogen, progesterone and hCG, change quickly. She may feel nauseated at any time of day, need more rest or notice changes in her mood even before the pregnancy shows.",
      key_symptoms:["Nausea and vomiting  -  often worst in weeks 6-10","Tiredness or needing more rest","Breast tenderness and sensitivity","Food aversions  -  smells that never bothered her may now trigger nausea","Heightened emotions and anxiety","Frequent urination","Headaches"],
      your_role:[
        {action:"Take over cooking if smells trigger her nausea"},
        {action:"Ask if she wants you at the first prenatal visit and later appointments."},
        {action:"Stop expecting her to entertain, socialize, or perform at previous energy levels"},
        {action:"Stock snacks she can tolerate  -  crackers, ginger candies, cold foods"},
        {action:"Do not tell her she 'doesn't look pregnant'  -  she feels it intensely"},
        {action:"Research the pregnancy with her  -  read the same app or book she is reading"},
        {action:"Handle household tasks she can no longer tolerate (strong smells, heavy lifting)"},
        {action:"Let her rest without guilt, commentary, or suggestions to 'push through'"},
      ],
      avoid:["Complaining about her changed appetite or energy","Telling her she should be excited when she feels terrible","Sharing the news before she is ready","Dismissing her symptoms as 'just pregnancy'","Asking if the baby is yours to joke  -  this lands differently than you think"],
      discussion:"What has surprised you most about the first trimester? What has been hardest for you to understand or accept? What does she need most right now that you haven't figured out how to give yet?",
    },
    es:{
      title:"Primer Trimestre: Semanas 1-13",
      what_shes_going_through:"Los niveles de estrógeno, progesterona y hCG cambian rápido. Puede sentir náuseas a cualquier hora, necesitar más descanso o notar cambios de ánimo antes de que se le note el embarazo.",
      key_symptoms:["Náuseas y vómitos  -  a menudo peores en las semanas 6-10","Cansancio o necesidad de descansar más","Sensibilidad en los senos","Aversiones a los alimentos y olores","Emociones intensificadas y ansiedad","Micción frecuente","Dolor de cabeza"],
      your_role:[
        {action:"Encárgate de cocinar si los olores le provocan náuseas."},
        {action:"Pregúntale si quiere que la acompañes a la primera cita prenatal y a las siguientes."},
        {action:"No esperes que reciba visitas ni haga tantos planes como antes."},
        {action:"Ten bocadillos que pueda tolerar: galletas, caramelos de jengibre"},
        {action:"Evita decirle que no parece embarazada. Ella ya nota los cambios."},
        {action:"Investiga el embarazo con ella  -  lee la misma aplicación o libro"},
        {action:"Encárgate de las tareas del hogar que ya no puede tolerar"},
        {action:"Deja que descanse sin hacerla sentir culpable ni presionarla para seguir."},
      ],
      avoid:["Quejarte de su apetito o energía cambiados","Decirle que debería estar emocionada cuando se siente terrible","Compartir la noticia antes de que ella esté lista","Desestimar sus síntomas como 'solo embarazo'","Bromear sobre quién es el padre del bebé"],
      discussion:"¿Qué te ha sorprendido más del primer trimestre? ¿Qué ha sido más difícil de entender o aceptar para ti? ¿Qué necesita más de ti ahora que aún no sabes cómo ofrecerle?",
    },
    ht:{
      title:"Premye Trimès: Semèn 1-13",
      what_shes_going_through:"Nivo òmòn tankou estwojèn, pwojestewòn ak hCG chanje vit. Li ka gen kè plen nenpòt lè, bezwen plis repo oswa santi emosyon l chanje anvan vant li kòmanse parèt.",
      key_symptoms:["Kè plen ak vomisman  -  souvan pi mal nan semèn 6-10","Fatig oswa bezwen plis repo","Sansibilite nan tete","Avèsyon manje ak sant","Emosyon ogmante ak enkyetid","Pipi souvan","Maltèt"],
      your_role:[
        {action:"Pran responsablite kwit manje si sant yo deklanchen kè plen li"},
        {action:"Mande l si li vle w avè l nan premye vizit gwosès la ak nan lòt randevou yo."},
        {action:"Pa atann pou l resevwa vizit oswa fè tout aktivite li te konn fè yo."},
        {action:"Estoke goute li ka tolere: krakers, bonbon jenjab"},
        {action:"Pa di l li pa sanble ansent. Li deja santi chanjman yo."},
        {action:"Fè rechèch gwosès avèk li  -  li menm aplikasyon oswa liv li ap li"},
        {action:"Okipe travay kay li pa ka tolere ankò"},
        {action:"Kite l repoze san w pa fè l santi l koupab oswa pouse l fè plis."},
      ],
      avoid:["Plenyen sou apeti oswa enèji chanje li","Di l li ta dwe kontan lè l pa santi l byen","Pataje nouvèl la anvan li pare","Rejte sentòm li kòm 'jis gwosès'","Fè blag sou kiyès ki papa tibebe a"],
      discussion:"Ki sa ki pi sipriz ou nan premye trimès la? Ki sa ki pi difisil pou ou konprann oswa aksepte? Ki sa li pi bezwen nan men w kounye a ou poko konnen kijan pou w ba li?",
    },
    fr:{
      title:"Premier Trimestre: Semaines 1-13",
      what_shes_going_through:"Les taux d’œstrogènes, de progestérone et d’hCG évoluent vite. Elle peut avoir des nausées à toute heure, avoir besoin de plus de repos ou ressentir des changements d’humeur avant même que sa grossesse se voie.",
      key_symptoms:["Nausées et vomissements  -  souvent pires aux semaines 6-10","Fatigue ou besoin de repos accru","Sensibilité des seins","Aversions alimentaires et olfactives","Émotions intensifiées et anxiété","Mictions fréquentes","Maux de tête"],
      your_role:[
        {action:"Prenez en charge la cuisine si les odeurs déclenchent ses nausées"},
        {action:"Demandez-lui si elle souhaite que vous l’accompagniez à la première consultation prénatale et aux suivantes."},
        {action:"Ne vous attendez pas à ce qu'elle divertisse ou socialise comme avant"},
        {action:"Gardez des collations qu'elle peut tolérer: crackers, bonbons au gingembre"},
        {action:"Évitez de lui dire que sa grossesse ne se voit pas. Elle en ressent déjà les effets."},
        {action:"Faites des recherches sur la grossesse avec elle"},
        {action:"Gérez les tâches ménagères qu'elle ne peut plus tolérer"},
        {action:"Laissez-la se reposer sans la culpabiliser ni l’inciter à se dépasser."},
      ],
      avoid:["Se plaindre de son appétit ou de son énergie changés","Lui dire qu'elle devrait être enthousiaste quand elle se sent terrible","Partager la nouvelle avant qu'elle soit prête","Minimiser ses symptômes comme 'juste la grossesse'","Plaisanter sur la paternité du bébé"],
      discussion:"Qu'est-ce qui vous a le plus surpris au premier trimestre? Qu'est-ce qui a été le plus difficile à comprendre ou accepter? De quoi a-t-elle le plus besoin aujourd’hui que vous ne savez pas encore comment lui apporter ?",
    },
  },

  t2:{
    en:{
      title:"Second Trimester: Weeks 14-27",
      what_shes_going_through:"For many people, the second trimester brings relief  -  nausea fades, energy returns, and the pregnancy becomes visible. She starts feeling the baby move. This is often when the pregnancy becomes emotionally real for partners too. But body image shifts, round ligament pain, heartburn, and growing anxiety about birth are also present.",
      key_symptoms:["Visible baby bump  -  she may feel self-conscious or proud or both","She may start feeling the baby move","Round ligament pain  -  sharp pains on the sides of the abdomen","Heartburn and indigestion","Back pain begins","Possible sex drive changes  -  in either direction","Increased emotional investment and anxiety about the future"],
      your_role:[
        {action:"Feel the baby move with her  -  put your hand on her belly when she invites you"},
        {action:"Offer to join her for the anatomy ultrasound, often around 18–22 weeks."},
        {action:"Affirm her changing body  -  with words and presence, not just performance"},
        {action:"Begin building the nursery or baby space together"},
        {action:"Take a childbirth education class together this trimester"},
        {action:"Help her research pediatricians and build the care team"},
        {action:"Have the hard conversations now: birth preferences, parenting values, finances"},
        {action:"Plan something special together  -  babymoon, date nights, connection time"},
      ],
      avoid:["Commenting on her weight or size  -  even positively, unless she invites it","Assuming her energy return means everything is 'back to normal'","Missing an ultrasound she asked you to attend without talking it over","Postponing the important conversations about birth and parenting"],
      discussion:"Have you felt the baby move yet? What did that feel like? What conversations have you been avoiding that you need to have before the birth?",
    },
    es:{
      title:"Segundo Trimestre: Semanas 14-27",
      what_shes_going_through:"Para muchas personas, el segundo trimestre trae alivio  -  las náuseas desaparecen, la energía regresa y el embarazo se hace visible. Comienza a sentir al bebé moverse. Pero también están presentes los cambios en la imagen corporal, el dolor de ligamento redondo, la acidez y la creciente ansiedad sobre el parto.",
      key_symptoms:["Barriga visible  -  puede sentirse insegura o orgullosa o ambas","Puede empezar a sentir los movimientos del bebé","Dolor de ligamento redondo  -  dolores agudos en los lados del abdomen","Acidez e indigestión","Inicio de dolor de espalda","Posibles cambios en el deseo sexual","Más ilusión y preocupación por el futuro"],
      your_role:[
        {action:"Siente al bebé moverse con ella cuando te invite"},
        {action:"Ofrécete a acompañarla a la ecografía anatómica, que suele hacerse entre las semanas 18 y 22."},
        {action:"Afirma su cuerpo cambiante con palabras y presencia"},
        {action:"Comienza a preparar el espacio del bebé juntos"},
        {action:"Tomen juntos una clase de educación para el parto"},
        {action:"Ayúdala a buscar pediatra y a elegir al equipo que la atenderá."},
        {action:"Hablen de sus preferencias para el parto, de cómo quieren criar al bebé y del dinero."},
        {action:"Reserven tiempo para hacer juntos algo que disfruten."},
      ],
      avoid:["Comentar su peso o tamaño","Asumir que el regreso de energía significa que todo está 'de vuelta a la normalidad'","Faltar sin avisar a una ecografía a la que te pidió que fueras","Posponer las conversaciones importantes sobre el parto"],
      discussion:"¿Has sentido al bebé moverse? ¿Qué sentiste? ¿Qué conversaciones has estado evitando que necesitas tener antes del nacimiento?",
    },
    ht:{
      title:"Dezyèm Trimès: Semèn 14-27",
      what_shes_going_through:"Pou anpil moun, dezyèm trimès la pote soulajman  -  kè plen diminye, enèji tounen, epi gwosès la vin vizib. Li kòmanse santi bebe a deplase. Men chanjman imaj kò, doulè ligaman won, brile lestomak, ak enkyetid sou akouchman prezant tou.",
      key_symptoms:["Vant gwosès vizib","Li ka kòmanse santi tibebe a bouje","Doulè ligaman won","Brile lestomak ak endijestyon","Doulè do kòmanse","Posib chanjman nan dezir seksyèl","Plis emosyon ak enkyetid pou lavni"],
      your_role:[
        {action:"Santi bebe a deplase avèk li lè li envite ou"},
        {action:"Ofri pou w ale avè l nan sonografi pou egzamine kò tibebe a, souvan ant 18 ak 22 semèn."},
        {action:"Afime kò ki ap chanje li avèk mo ak prezans"},
        {action:"Kòmanse prepare espas bebe a ansanm"},
        {action:"Pran yon klas edikasyon akouchman ansanm"},
        {action:"Ede l chèche yon pedyat epi chwazi ekip swen li."},
        {action:"Pale sou jan li ta renmen akouche, jan nou vle leve timoun nan ak kesyon lajan."},
        {action:"Rezève tan pou nou fè yon bagay nou renmen ansanm."},
      ],
      avoid:["Komante pwa oswa gwosè li","Sipoze retounen enèji vle di tout bagay 'tounen nòmal'","Rate yon sonografi li te mande w ale avè l san w pa pale avè l anvan","Remèt konvèsasyon enpòtan sou akouchman"],
      discussion:"Eske ou te santi bebe a deplase deja? Kijan sa te santi? Ki konvèsasyon ou ap evite ki ou bezwen fè anvan akouchman?",
    },
    fr:{
      title:"Deuxième Trimestre: Semaines 14-27",
      what_shes_going_through:"Pour beaucoup, le deuxième trimestre apporte du soulagement  -  les nausées s'estompent, l'énergie revient et la grossesse devient visible. Elle commence à sentir le bébé bouger. Mais les changements d'image corporelle, les douleurs ligamentaires, les brûlures d'estomac et l'anxiété croissante sur l'accouchement sont aussi présents.",
      key_symptoms:["Ventre visible","Elle peut commencer à sentir le bébé bouger","Douleurs ligamentaires rondes","Brûlures d'estomac et indigestion","Début de douleurs dorsales","Possibles changements de libido","Plus d’émotions et d’inquiétudes pour l’avenir"],
      your_role:[
        {action:"Sentez le bébé bouger avec elle quand elle vous y invite"},
        {action:"Proposez de l’accompagner à l’échographie morphologique, souvent entre 18 et 22 semaines d’aménorrhée."},
        {action:"Affirmez son corps qui change avec des mots et de la présence"},
        {action:"Commencez à préparer l'espace bébé ensemble"},
        {action:"Suivez ensemble un cours de préparation à l'accouchement"},
        {action:"Aidez-la à chercher un pédiatre et à choisir son équipe soignante."},
        {action:"Parlez de ses souhaits pour la naissance, de vos valeurs éducatives et du budget."},
        {action:"Réservez du temps pour une activité qui vous plaît à tous les deux."},
      ],
      avoid:["Commenter son poids ou sa taille","Supposer que le retour d'énergie signifie que tout est 'revenu à la normale'","Manquer une échographie à laquelle elle vous avait demandé d’assister sans en discuter avec elle","Reporter les conversations importantes sur l'accouchement"],
      discussion:"Avez-vous senti le bébé bouger? Qu’avez-vous ressenti ? Quelles conversations avez-vous évitées et que vous devez avoir avant la naissance?",
    },
  },

  t3:{
    en:{
      title:"Third Trimester: Weeks 28-40",
      what_shes_going_through:"Sleep may be harder as the baby grows. She may be imagining the birth and wondering what parenthood will feel like. Ask what worries her, listen, and make plans together.",
      key_symptoms:["Difficulty sleeping  -  cannot find a comfortable position","Getting tired more quickly during everyday activities","Mild swelling of the feet or ankles","Braxton Hicks contractions (practice contractions)","Increased back and pelvic pain","Frequent urination returns","An urge to prepare the home for the baby","Anxiety and emotional intensity about birth and becoming a parent"],
      your_role:[
        {action:"Talk through her birth plan. Give her time to speak and speak for her only if she asks."},
        {action:"Prepare the hospital bag together before Week 36"},
        {action:"Know the route to the hospital and backup routes"},
        {action:"Ask the care team when to call or go in. Never wait for a 5-1-1 pattern if there are warning signs."},
        {action:"Help her set up for postpartum recovery at home"},
        {action:"Take over as many physical tasks as possible  -  dishes, laundry, groceries"},
        {action:"Sit with her anxiety  -  do not dismiss it or try to fix it immediately"},
        {action:"Make sure your own bags are packed and your job knows about leave plans"},
      ],
      avoid:["'You're almost there' as if it's a complaint to be managed","Waiting for her to tell you what to do  -  anticipate","Leaving town or being unavailable after Week 36","Underestimating how physically uncomfortable she is"],
      discussion:"Have you read the birth plan? What parts feel unclear or uncomfortable to you? What is your biggest fear about the birth itself? Have you told her that?",
    },
    es:{
      title:"Tercer Trimestre: Semanas 28-40",
      what_shes_going_through:"Puede costarle más dormir a medida que crece el bebé. Quizá esté imaginando el parto y pensando en cómo será ser madre. Pregúntale qué le preocupa, escucha y hagan planes juntos.",
      key_symptoms:["Dificultad para dormir","Cansarse más rápido en las actividades diarias","Hinchazón leve en los pies o tobillos","Contracciones de Braxton Hicks","Mayor dolor de espalda y pélvico","Necesidad de orinar más a menudo","Ganas de preparar la casa para el bebé","Ansiedad e intensidad emocional sobre el parto"],
      your_role:[
        {action:"Hablen de su plan de parto. Dale tiempo para hablar y habla en su nombre solo si te lo pide."},
        {action:"Prepara la bolsa del hospital juntos antes de la semana 36"},
        {action:"Conoce la ruta al hospital y rutas alternativas"},
        {action:"Pregunten al equipo cuándo llamar o ir al hospital. Si hay señales de alarma, no esperen el patrón 5-1-1."},
        {action:"Ayúdala a prepararse para la recuperación postparto en casa"},
        {action:"Encárgate de tareas como lavar los platos, hacer la compra o lavar la ropa."},
        {action:"Escucha sus preocupaciones sin minimizarlas ni intentar resolverlas enseguida."},
        {action:"Prepara tu propia bolsa y confirma tus planes de licencia en el trabajo."},
      ],
      avoid:["'Ya casi llegas' como si fuera una queja a gestionar","Esperar a que ella te diga qué hacer  -  anticipa","Salir de la ciudad o estar no disponible después de la semana 36","Restar importancia a sus molestias físicas"],
      discussion:"¿Has leído el plan de parto? ¿Qué partes te parecen poco claras o incómodas? ¿Cuál es tu mayor miedo sobre el parto? ¿Se lo has contado?",
    },
    ht:{
      title:"Twazyèm Trimès: Semèn 28-40",
      what_shes_going_through:"Li ka vin pi difisil pou l dòmi pandan tibebe a ap grandi. Li ka ap reflechi sou akouchman an ak sou sa sa vle di pou l vin manman. Mande l sa k ap enkyete l, koute l epi fè plan ansanm.",
      key_symptoms:["Difikilte pou dòmi","Fatige pi vit pandan aktivite chak jou","Pye oswa je pye ki yon ti jan anfle","Kontraksiyon Braxton Hicks","Plis doulè do ak pelvik","Bezwen pipi pi souvan","Anvi prepare kay la pou tibebe a","Enkyetid ak entansite emosyonèl sou akouchman"],
      your_role:[
        {action:"Pale sou plan akouchman li. Ba li tan pou l pale. Pale nan non l sèlman si li mande w."},
        {action:"Prepare sak lopital ansanm anvan Semèn 36"},
        {action:"Konnen wout lopital ak wout altènatif"},
        {action:"Mande ekip la kilè pou n rele oswa ale lopital. Si gen siy danje, pa tann kontraksyon yo suiv modèl 5-1-1 lan."},
        {action:"Ede li prepare pou rekiperasyon apre akouchman lakay"},
        {action:"Pran plis travay nan kay la tankou lave asyèt, lave rad ak fè makèt."},
        {action:"Koute sa k ap enkyete l san w pa minimize l ni chèche regle tout bagay tousuit."},
        {action:"Prepare sak pa w epi konfime plan konje w nan travay ou."},
      ],
      avoid:["'Ou prèske rive' tankou yon plent pou jere","Tann li di ou kisa pou fè  -  antisipe","Kite lavil oswa pa disponib apre Semèn 36","Minimize malèz li santi nan kò l"],
      discussion:"Eske ou te li plan akouchman an? Ki pati ki parèt pa klè oswa inkonfortab pou ou? Ki pi gwo pè ou sou akouchman an? Èske w pale avè l de sa?",
    },
    fr:{
      title:"Troisième Trimestre: Semaines 28-40",
      what_shes_going_through:"À mesure que le bébé grandit, elle peut avoir plus de mal à dormir. Elle pense peut-être à la naissance et à ce que sera la vie de mère. Demandez-lui ce qui l’inquiète, écoutez-la et préparez-vous ensemble.",
      key_symptoms:["Difficulté à dormir","Fatigue plus rapide dans les activités quotidiennes","Léger gonflement des pieds ou des chevilles","Contractions de Braxton Hicks","Douleurs dorsales et pelviennes accrues","Envie d’uriner plus fréquente","Envie de préparer la maison pour le bébé","Anxiété et intensité émotionnelle sur l'accouchement"],
      your_role:[
        {action:"Discutez de son projet de naissance. Laissez-lui le temps de parler et ne parlez en son nom que si elle vous le demande."},
        {action:"Préparez le sac de maternité ensemble avant la semaine 36"},
        {action:"Connaissez le chemin vers l'hôpital et les itinéraires alternatifs"},
        {action:"Demandez à l’équipe quand appeler ou vous rendre à la maternité. En cas de signe d’alerte, n’attendez pas que les contractions suivent le rythme 5-1-1."},
        {action:"Aidez-la à se préparer pour la récupération post-partum à la maison"},
        {action:"Prenez en charge davantage de tâches, comme la vaisselle, les lessives ou les courses."},
        {action:"Écoutez ses inquiétudes sans les minimiser ni chercher à tout régler aussitôt."},
        {action:"Préparez votre propre sac et confirmez vos dates de congé au travail."},
      ],
      avoid:["'Vous y êtes presque' comme si c'était une plainte à gérer","Attendre qu'elle vous dise quoi faire  -  anticipez","Quitter la ville ou être indisponible après la semaine 36","Minimiser son inconfort physique"],
      discussion:"Avez-vous lu le plan d'accouchement? Quelles parties vous semblent peu claires? Quelle est votre plus grande peur concernant l'accouchement? Lui en avez-vous parlé ?",
    },
  },

  labor_prep:{
    en:{
      title:"Preparing for Labor: Your Homework",
      intro:"A little practice can help you feel ready. Ask the care team when to call and when to go in. Some use 5-1-1 at term: contractions 5 minutes apart, lasting 1 minute each, for 1 hour. Follow her care team’s instructions. If labor may be starting before 37 weeks or there are warning signs, seek care right away.",
      checklist:[
        {task:"Take a childbirth education class together  -  in person if possible",priority:"essential"},
        {task:"Read the birth plan at least twice and ask questions about parts you don't understand",priority:"essential"},
        {task:"Know the name and phone number of the doula if one is hired",priority:"essential"},
        {task:"Know when to call the provider vs. when to go directly to the hospital",priority:"essential"},
        {task:"Have the hospital bag packed and in the car by Week 36",priority:"essential"},
        {task:"Practice timing contractions and ask whether 5-1-1 applies to her.",priority:"essential"},
        {task:"Practice one comfort technique: hip squeeze, back pressure, breathing together",priority:"high"},
        {task:"Know what an epidural is and when she does or doesn't want to be offered one",priority:"high"},
        {task:"Ask how she feels about induction and cesarean birth, and what support she would like.",priority:"high"},
        {task:"Charge your phone and pack snacks for yourself.",priority:"practical"},
      ],
      language:[
        {situation:"She says she can't do this",say:"'You ARE doing this. I'm right here. One contraction at a time.'"},
        {situation:"She asks for an epidural after previously preferring not to have one",say:"“Would you like me to let the team know? I support your choice.”"},
        {situation:"You don't know what to do",say:"Ask if she wants a hand to hold or would rather have space. Let her lead."},
        {situation:"The team suggests something outside the plan",say:"If she asks and there’s time: “Could you explain the options to her?” Never delay urgent care."},
      ],
      discussion:"Have you done the items on this list? Which ones feel most intimidating? What would make you feel more prepared?",
    },
    es:{
      title:"Preparándose para el Parto: Tu Tarea",
      intro:"Practicar un poco puede ayudarte a sentirte preparado. Pregunten al equipo cuándo llamar y cuándo ir al hospital. A veces se usa la pauta 5-1-1 al llegar a término: contracciones cada 5 minutos, de 1 minuto cada una, durante 1 hora. Sigan las indicaciones de su equipo. Si el parto parece empezar antes de las 37 semanas o hay señales de alarma, busquen atención de inmediato.",
      checklist:[
        {task:"Tomar juntos una clase de educación para el parto",priority:"essential"},
        {task:"Leer el plan de parto al menos dos veces y hacer preguntas",priority:"essential"},
        {task:"Conocer el número de teléfono de la doula si se contrató una",priority:"essential"},
        {task:"Saber cuándo llamar al proveedor vs. cuándo ir directamente al hospital",priority:"essential"},
        {task:"Tener la bolsa del hospital empacada y en el auto para la semana 36",priority:"essential"},
        {task:"Practica cómo medir las contracciones y pregunta si la pauta 5-1-1 se aplica a su caso.",priority:"essential"},
        {task:"Practicar una técnica de confort: compresión de caderas, presión de espalda",priority:"high"},
        {task:"Saber cuándo ella quiere o no quiere que le ofrezcan la epidural",priority:"high"},
        {task:"Pregúntale qué opina de la inducción y la cesárea y cómo quiere que la apoyes.",priority:"high"},
        {task:"Carga el teléfono y lleva algo para comer.",priority:"practical"},
      ],
      language:[
        {situation:"Ella dice que no puede hacer esto",say:"'LO ESTÁS haciendo. Estoy aquí. Una contracción a la vez.'"},
        {situation:"Pide la epidural aunque antes prefería no recibirla",say:"«¿Quieres que avise al equipo? Apoyo tu decisión»."},
        {situation:"No sabes qué hacer",say:"Pregúntale si quiere tomarte de la mano o prefiere tener más espacio. Sigue sus indicaciones."},
        {situation:"El equipo propone algo que no estaba en el plan",say:"Si te pide ayuda y hay tiempo: «¿Podrían explicarle las opciones?». Nunca retrases la atención urgente."},
      ],
      discussion:"¿Has completado los elementos de esta lista? ¿Cuáles se sienten más intimidantes? ¿Qué te haría sentir más preparado?",
    },
    ht:{
      title:"Prepare pou Travay: Devwa Ou",
      intro:"Pratike yon ti jan ka ede w santi w pare. Mande ekip la kilè pou n rele ak kilè pou n ale lopital. Pafwa lè gwosès la rive a tèm yo sèvi ak modèl 5-1-1 lan: kontraksyon chak 5 minit, ki dire 1 minit chak, pandan 1 èdtan. Suiv sa ekip swen an di. Si sanble tranche a kòmanse anvan 37 semèn oswa gen siy danje, chèche swen tousuit.",
      checklist:[
        {task:"Pran yon klas edikasyon akouchman ansanm",priority:"essential"},
        {task:"Li plan akouchman an omwen de fwa epi poze kesyon",priority:"essential"},
        {task:"Konnen nimewo telefòn doula a si yo te angaje youn",priority:"essential"},
        {task:"Konnen ki lè pou rele pwofesyonèl kont ki lè pou ale dirèkteman lopital",priority:"essential"},
        {task:"Sak lopital pakote epi nan machin anvan Semèn 36",priority:"essential"},
        {task:"Pratike mezire kontraksyon yo epi mande si modèl 5-1-1 lan bon pou li.",priority:"essential"},
        {task:"Pratike yon teknik konfò: presyon hanch, presyon do",priority:"high"},
        {task:"Konnen kijan li santi sou epidiral",priority:"high"},
        {task:"Mande l sa li panse sou pwovoke tranche ak sou sezaryèn, epi ki sipò li vle.",priority:"high"},
        {task:"Chaje telefòn ou epi mete yon ti manje nan sak ou.",priority:"practical"},
      ],
      language:[
        {situation:"Li di li pa ka fè sa",say:"'OU AP FÈ LI. Mwen la. Youn kontraksiyon nan yon tan.'"},
        {situation:"Li mande epidiral la apre li te di li ta prefere pa pran l",say:"“Èske w vle m fè ekip la konnen? Mwen soutni chwa w.”"},
        {situation:"Ou pa konnen kisa pou fè",say:"Mande l si li vle kenbe men w oswa si li ta pito gen plis espas. Respekte sa li vle."},
        {situation:"Ekip la pwopoze yon bagay ki pa nan plan an",say:"Si li mande w èd epi gen tan: “Èske nou ka esplike l ki chwa li genyen?” Pa janm retade swen ijan."},
      ],
      discussion:"Eske ou fè atik yo nan lis sa a? Ki youn ki parèt pi entimidan? Kisa ki ta fè ou santi plis prepare?",
    },
    fr:{
      title:"Se Préparer pour l'Accouchement: Vos Devoirs",
      intro:"Un peu de pratique peut vous aider à vous préparer. Demandez à l’équipe quand appeler et quand venir. À terme, certaines équipes proposent le repère 5-1-1 : des contractions toutes les 5 minutes, d’une durée de 1 minute chacune, pendant 1 heure. Suivez les consignes de son équipe. Si le travail semble commencer avant 37 semaines d’aménorrhée ou en cas de signe d’alerte, consultez immédiatement.",
      checklist:[
        {task:"Suivre ensemble un cours de préparation à l'accouchement",priority:"essential"},
        {task:"Lire le plan d'accouchement au moins deux fois et poser des questions",priority:"essential"},
        {task:"Connaître le numéro de téléphone de la doula si une a été engagée",priority:"essential"},
        {task:"Savoir quand appeler le prestataire vs. quand aller directement à l'hôpital",priority:"essential"},
        {task:"Avoir le sac de maternité préparé et dans la voiture avant la semaine 36",priority:"essential"},
        {task:"Entraînez-vous à chronométrer les contractions et demandez si le repère 5-1-1 s’applique à sa situation.",priority:"essential"},
        {task:"Pratiquer une technique de confort: compression des hanches, pression dorsale",priority:"high"},
        {task:"Savoir quand elle veut ou ne veut pas que la péridurale lui soit proposée",priority:"high"},
        {task:"Demandez-lui ce qu’elle pense du déclenchement et de la césarienne, et comment elle souhaite être soutenue.",priority:"high"},
        {task:"Chargez votre téléphone et prévoyez une collation.",priority:"practical"},
      ],
      language:[
        {situation:"Elle dit qu'elle ne peut pas faire ça",say:"'Tu LE FAIS. Je suis là. Une contraction à la fois.'"},
        {situation:"Elle demande la péridurale alors qu’elle préférait s’en passer",say:"« Veux-tu que je prévienne l’équipe ? Je soutiens ton choix. »"},
        {situation:"Vous ne savez pas quoi faire",say:"Demandez-lui si elle souhaite vous tenir la main ou préfère avoir de l’espace. Respectez sa réponse."},
        {situation:"L’équipe fait une proposition qui ne figurait pas dans le projet de naissance",say:"Si elle vous le demande et qu’il y a du temps : « Pourriez-vous lui expliquer les options ? » Ne retardez jamais les soins urgents."},
      ],
      discussion:"Avez-vous accompli les éléments de cette liste? Lesquels vous semblent les plus intimidants? Qu'est-ce qui vous ferait vous sentir plus préparé?",
    },
  },

  hospital:{
    en:{
      title:"At the Hospital: Your Job Description",
      intro:"At the hospital, ask what would help now. Her preferences may change. Let her speak first, and speak for her only if she asks.",
      phases:[
        {phase:"Triage / Admission",color:"teal",role:"Offer to carry the bags. Keep her birth plan and the information she wants handy, such as her due date, clinician’s name, allergies and insurance. Give her time to answer questions."},
        {phase:"Early Labor at Hospital",color:"blue",role:"Ask whether she wants help moving, changing positions, water or ice. Check with the team about any restrictions. Note contraction times if useful, report changes and put your phone away. Dim the lights or play quiet music if she wants."},
        {phase:"Active Labor",color:"purple",role:"Ask whether she wants you close. Offer pressure on her back or breathe together if she likes. Stop if she pulls away. “You’re doing it. I’m here.”"},
        {phase:"Transition",color:"orange",role:"She may shake or feel overwhelmed. Let the team know what’s happening. Stay nearby if she wants, without predicting how soon the baby will come. “One contraction at a time.”"},
        {phase:"Pushing",color:"green",role:"Follow her lead and the team’s guidance. If she asks, support her leg or count with her. Stay connected and offer encouragement."},
        {phase:"Immediately After Birth",color:"pink",role:"Ask about skin-to-skin contact if she wants it and it is safe. Cut the cord only if invited. Ask before taking photos or sharing news. Tell her what you admired about her."},
      ],
      discussion:"What part of being in the labor room feels most intimidating to you? Have you told her? What do you think she needs most from you in that room?",
    },
    es:{
      title:"En el Hospital: Tu Descripción de Trabajo",
      intro:"En el hospital, pregúntale qué le ayudaría ahora. Sus preferencias pueden cambiar. Dale tiempo para responder y habla en su nombre solo si te lo pide.",
      phases:[
        {phase:"Triaje / Admisión",color:"teal",role:"Ofrécete a llevar las bolsas. Ten a mano su plan de parto y los datos que ella quiera, como la fecha probable de parto, el nombre de su profesional de salud, las alergias y el seguro. Deja que responda a las preguntas."},
        {phase:"Parto Temprano en el Hospital",color:"blue",role:"Pregúntale si quiere ayuda para moverse o cambiar de posición, agua o hielo. Consulta al equipo si hay restricciones. Si sirve, mide las contracciones. Comunica cualquier cambio y guarda el teléfono. Si quiere, baja las luces o pon música suave."},
        {phase:"Parto Activo",color:"purple",role:"Pregúntale si te quiere cerca. Ofrécele presión en la espalda o respirar juntos si eso la alivia. Si se aparta, detente. «Lo estás haciendo. Estoy aquí»."},
        {phase:"Transición",color:"orange",role:"Puede temblar o sentirse abrumada. Avisa al equipo de lo que está pasando. Quédate cerca si ella quiere, sin predecir cuánto falta para el nacimiento. «Una contracción a la vez»."},
        {phase:"Pujo",color:"green",role:"Sigue sus preferencias y las indicaciones del equipo. Si te lo pide, sostén su pierna o cuenta con ella. Mantente presente y anímala."},
        {phase:"Inmediatamente Después del Nacimiento",color:"pink",role:"Pregunta por el contacto piel con piel si ella lo desea y es seguro. Corta el cordón solo si te invitan a hacerlo. Pide permiso antes de tomar fotos o compartir la noticia. Dile qué admiraste de ella."},
      ],
      discussion:"¿Qué parte de estar en la sala de parto te parece más intimidante? ¿Se lo has dicho? ¿Qué crees que ella necesita más de ti en esa sala?",
    },
    ht:{
      title:"Nan Lopital: Deskripsyon Travay Ou",
      intro:"Nan lopital la, mande l sa ki ta ede l kounye a. Li ka chanje lide. Ba li tan pou l reponn epi pale nan non l sèlman si li mande w.",
      phases:[
        {phase:"Triaj / Admisyon",color:"teal",role:"Ofri pou pote sak yo. Kenbe plan akouchman li ak enfòmasyon li vle genyen toupre l, tankou dat yo prevwa l ap akouche a, non pwofesyonèl swen an, alèji li ak asirans li. Ba li tan pou l reponn kesyon yo."},
        {phase:"Kòmansman tranche nan lopital la",color:"blue",role:"Mande l si li ta renmen èd pou l bouje oswa chanje pozisyon, si li vle dlo oswa glas. Verifye ak ekip la si gen limit. Mezire kontraksyon yo si sa itil epi fè ekip la konnen si gen chanjman. Mete telefòn ou sou kote. Bese limyè yo oswa mete mizik dous si li vle."},
        {phase:"Faz aktif tranche a",color:"purple",role:"Mande l si li vle w toupre l. Ofri pou w peze do l oswa respire ansanm si sa soulaje l. Si l rale kò l, sispann. “W ap fè l. Mwen la.”"},
        {phase:"Tranzisyon",color:"orange",role:"Li ka ap tranble oswa li ka santi li pa kapab ankò. Di ekip la sa k ap pase. Rete bò kote l si li vle. Pa predi konbyen tan ki rete anvan tibebe a fèt. “Ann pran yon kontraksyon alafwa.”"},
        {phase:"Pouse",color:"green",role:"Suiv sa li vle ak konsèy ekip la. Si l mande w, kenbe janm li oswa konte avè l. Rete prezan epi ankouraje l."},
        {phase:"Imedyatman Apre Nesans",color:"pink",role:"Mande si li ka mete tibebe a po sou po si li vle sa epi sa pa gen danje. Koupe kòd lonbrit la sèlman si yo envite w fè sa. Mande pèmisyon anvan w pran foto oswa bay nouvèl la. Di l sa w admire lakay li."},
      ],
      discussion:"Ki sa ki pi enkyete w nan sal akouchman an? Èske w pale avè l de sa? Ki sa w panse li pi bezwen nan men w nan moman sa a?",
    },
    fr:{
      title:"À l'Hôpital: Votre Description de Poste",
      intro:"À l’hôpital, demandez-lui ce qui l’aiderait à cet instant. Ses souhaits peuvent changer. Laissez-la parler en premier et ne parlez en son nom que si elle vous le demande.",
      phases:[
        {phase:"Triage / Admission",color:"teal",role:"Proposez de porter les sacs. Gardez à portée de main son projet de naissance et les renseignements qu’elle souhaite avoir avec elle : date prévue d’accouchement, nom du soignant, allergies et assurance. Laissez-lui le temps de répondre aux questions."},
        {phase:"Travail Précoce à l'Hôpital",color:"blue",role:"Demandez-lui si elle veut de l’aide pour bouger ou changer de position, de l’eau ou des glaçons. Vérifiez les consignes auprès de l’équipe. Si utile, chronométrez les contractions. Signalez les changements et rangez votre téléphone. Tamisez la lumière ou mettez une musique douce si elle le souhaite."},
        {phase:"Travail Actif",color:"purple",role:"Demandez-lui si elle souhaite votre présence à ses côtés. Proposez une pression dans le dos ou de respirer ensemble si cela la soulage. Arrêtez si elle s’écarte. « Tu y arrives. Je suis là. »"},
        {phase:"Transition",color:"orange",role:"Elle peut trembler ou se sentir dépassée. Prévenez l’équipe de ce qui se passe. Restez près d’elle si elle le souhaite, sans prédire le moment de la naissance. « Une contraction à la fois. »"},
        {phase:"Poussée",color:"green",role:"Respectez ses souhaits et les conseils de l’équipe. Si elle le demande, soutenez sa jambe ou comptez avec elle. Restez à son écoute et encouragez-la."},
        {phase:"Immédiatement Après la Naissance",color:"pink",role:"Demandez si le peau à peau est possible si elle le souhaite et que la situation le permet. Ne coupez le cordon que si on vous y invite. Demandez son accord avant de prendre des photos ou d’annoncer la naissance. Dites-lui ce que vous avez admiré chez elle."},
      ],
      discussion:"Quelle partie d'être dans la salle de travail vous semble la plus intimidante? Le lui avez-vous dit? De quoi pensez-vous qu'elle a le plus besoin de votre part dans cette salle?",
    },
  },

  mistakes:{
    en:{
      title:"Common Partner Mistakes  -  and How to Course Correct",
      intro:"Even with good intentions, you might miss what she needs. If you recognize a pattern here, ask her what would help and try one change.",
      items:[
        {mistake:"Trying to fix instead of feel",impact:"She does not want her pain solved. She wants to feel accompanied in it.",fix:"Instead of 'Have you tried...', try 'Tell me more about what that's like.'"},
        {mistake:"Comparing her experience to someone else's pregnancy",impact:"Every pregnancy is different. 'My sister sailed through hers' is not helpful information.",fix:"'Your experience is your experience. I'm not comparing you to anyone.'"},
        {mistake:"Making the pregnancy about your feelings",impact:"Your feelings matter  -  but when she shares something hard, that moment is about her.",fix:"Listen first. Process your feelings with a friend, a journal, or a therapist  -  not in her moment."},
        {mistake:"Disappearing into work or stress",impact:"She notices. It reads as abandonment, not busyness.",fix:"Name what's happening: 'Work is intense right now and I know I've been absent. I want to be more present. What do you need?'"},
        {mistake:"Only helping when asked",impact:"She becomes the project manager of her own care. That is exhausting.",fix:"Anticipate. If the dishes aren't done, do them. If she looks tired, offer before she has to ask."},
        {mistake:"Invalidating her fear about birth",impact:"'It'll be fine' shuts down the conversation. She needs to voice the fear.",fix:"'What are you most afraid of? I want to understand.' Then listen without rushing to reassure."},
        {mistake:"Treating the baby's needs as hers to manage",impact:"The message received: this is her job, not ours.",fix:"Own specific tasks  -  'I'll handle the pediatrician research'  -  and follow through without reminders."},
        {mistake:"Not knowing her birth preferences",impact:"You may miss a chance to support her choices. She can change her mind at any time.",fix:"Read the plan together. Ask what she wants now. Give her time to speak. Speak for her only if she asks."},
      ],
      discussion:"Which of these have you done? Which does she wish you would stop doing? What is the single most useful change you could make this week?",
    },
    es:{
      title:"Errores Comunes de las Parejas  -  y Cómo Corregir el Rumbo",
      intro:"Aunque tengas buenas intenciones, a veces cuesta ver qué necesita. Si reconoces algo que haces, pregúntale qué le ayudaría y prueba un cambio.",
      items:[
        {mistake:"Intentar solucionar en lugar de sentir",impact:"Ella no quiere que su dolor sea resuelto. Quiere sentirse acompañada en él.",fix:"En lugar de '¿Has probado...?', prueba 'Cuéntame más sobre cómo se siente eso.'"},
        {mistake:"Comparar su experiencia con el embarazo de alguien más",impact:"Cada embarazo es diferente.",fix:"'Tu experiencia es tu experiencia. No te estoy comparando con nadie.'"},
        {mistake:"Hacer que el embarazo gire en torno a tus sentimientos",impact:"Cuando ella comparte algo difícil, ese momento es sobre ella.",fix:"Escucha primero. Procesa tus sentimientos con un amigo o terapeuta, no en su momento."},
        {mistake:"Desaparecer en el trabajo o el estrés",impact:"Puede sentirse sola, aunque tú estés muy ocupado.",fix:"«El trabajo me ha absorbido y he estado ausente. Quiero estar más presente. ¿Qué necesitas?»"},
        {mistake:"Solo ayudar cuando se le pide",impact:"Ella se convierte en la gestora de proyecto de su propio cuidado.",fix:"Anticipa. Si los platos no están hechos, hazlos."},
        {mistake:"Invalidar su miedo sobre el parto",impact:"'Va a estar bien' cierra la conversación.",fix:"'¿A qué tienes más miedo? Quiero entender.' Luego escucha sin apresurarte a tranquilizarla."},
        {mistake:"Tratar el cuidado del bebé como si solo le correspondiera a ella",impact:"Puede sentir que toda la responsabilidad recae sobre ella.",fix:"Asume una tarea concreta, como buscar pediatra, sin esperar recordatorios."},
        {mistake:"No conocer sus preferencias para el parto",impact:"Puedes perder la oportunidad de apoyarla en sus decisiones. Ella puede cambiar de idea en cualquier momento.",fix:"Lean el plan juntos y pregúntale qué quiere ahora. Dale tiempo para hablar. Habla en su nombre solo si te lo pide."},
      ],
      discussion:"¿Cuál de estos has hecho? ¿Cuál desearía ella que dejaras de hacer? ¿Cuál es el cambio más útil que podrías hacer esta semana?",
    },
    ht:{
      title:"Erè Kouran Patnè  -  ak Kòman Korije Kou a",
      intro:"Menm lè w gen bon entansyon, ou ka pa wè sa l bezwen. Si w rekonèt yon abitid ou genyen, mande l sa ki ta ede l epi eseye chanje yon bagay.",
      items:[
        {mistake:"Eseye regle olye santi",impact:"Li pa vle doulè li rezoud. Li vle santi yo akonpaye li ladan.",fix:"Olye 'Eske ou te eseye...?', eseye 'Di mwen plis sou kijan sa santi.'"},
        {mistake:"Konpare eksperyans li ak gwosès yon lòt moun",impact:"Chak gwosès diferan.",fix:"'Eksperyans ou se eksperyans ou. Mwen pa konpare ou ak pèsòn.'"},
        {mistake:"Fè gwosès lan tounin sou santi ou",impact:"Lè li pataje yon bagay difisil, moman sa a se pou li.",fix:"Koute an premye. Trete santi ou avèk yon zanmi oswa terapis, pa nan moman pa li."},
        {mistake:"Disparèt nan travay oswa estrès",impact:"Menm si w okipe, li ka santi l poukont li.",fix:"“Travay la pran anpil tan m e mwen pa t la ase. Mwen vle pi prezan. Ki sa w bezwen?”"},
        {mistake:"Sèlman ede lè yo mande",impact:"Li vin jestyon pwojè swen pwòp tèt li.",fix:"Antisipe. Si plat yo pa lave, lave yo."},
        {mistake:"Minimize laperèz li genyen pou akouchman an",impact:"Lè w di « Tout bagay ap byen », sa ka fè l pa anvi pale ankò.",fix:"« Ki sa w pi pè? Mwen vle konprann. » Apre sa, koute l san w pa prese rasire l."},
        {mistake:"Kite l okipe tout bezwen tibebe a poukont li",impact:"Li ka santi se li sèl ki responsab tibebe a.",fix:"Pran yon travay presi, tankou chèche pedyat la, epi fè l san l pa bezwen raple w."},
        {mistake:"Pa konnen ki jan li ta renmen akouche",impact:"Ou ka rate yon okazyon pou w soutni chwa li. Li ka chanje lide nenpòt lè.",fix:"Li plan an ansanm. Mande l sa l vle kounye a. Ba li tan pou l pale. Pale nan non l sèlman si li mande w."},
      ],
      discussion:"Ki youn nan sa yo ou fè? Ki youn li ta vle ou sispann fè? Ki chanjman ki pi itil ou ka fè semèn sa a?",
    },
    fr:{
      title:"Erreurs Courantes des Partenaires  -  et Comment Corriger le Tir",
      intro:"Même avec de bonnes intentions, on peut passer à côté de ses besoins. Si vous reconnaissez une habitude, demandez-lui ce qui l’aiderait et essayez de changer une chose.",
      items:[
        {mistake:"Essayer de résoudre plutôt que de ressentir",impact:"Elle ne veut pas que sa douleur soit résolue. Elle veut se sentir accompagnée en elle.",fix:"Au lieu de 'As-tu essayé...?', essayez 'Dis-moi plus sur ce que ça fait.'"},
        {mistake:"Comparer son expérience à la grossesse de quelqu'un d'autre",impact:"Chaque grossesse est différente.",fix:"'Ton expérience est ton expérience. Je ne te compare à personne.'"},
        {mistake:"Faire de la grossesse quelque chose qui tourne autour de vos sentiments",impact:"Quand elle partage quelque chose de difficile, ce moment est pour elle.",fix:"Écoutez d'abord. Traitez vos sentiments avec un ami ou un thérapeute, pas dans son moment."},
        {mistake:"Disparaître dans le travail ou le stress",impact:"Elle peut se sentir seule, même si votre emploi du temps est chargé.",fix:"« Le travail m’a accaparé et j’ai été peu présent. Je voudrais être plus disponible. De quoi as-tu besoin ? »"},
        {mistake:"N'aider que lorsqu'on le demande",impact:"Elle devient la chef de projet de ses propres soins.",fix:"Anticipez. Si la vaisselle n'est pas faite, faites-la."},
        {mistake:"Invalider sa peur de l'accouchement",impact:"'Ça va aller' ferme la conversation.",fix:"'De quoi as-tu le plus peur? Je veux comprendre.' Puis écoutez sans vous précipiter à rassurer."},
        {mistake:"Lui laisser toute la responsabilité des soins du bébé",impact:"Elle peut avoir le sentiment que tout repose sur elle.",fix:"Prenez en charge une tâche précise, comme chercher un pédiatre, sans attendre qu’elle vous le rappelle."},
        {mistake:"Ne pas connaître ses souhaits pour la naissance",impact:"Vous risquez de manquer une occasion de soutenir ses choix. Elle peut changer d’avis à tout moment.",fix:"Lisez le projet ensemble. Demandez-lui ce qu’elle veut maintenant. Laissez-lui le temps de parler. Ne parlez en son nom que si elle vous le demande."},
      ],
      discussion:"Laquelle de ces erreurs avez-vous commises? Laquelle souhaiterait-elle que vous cessiez? Quel est le changement le plus utile que vous pourriez faire cette semaine?",
    },
  },

  wellness:{
    en:{
      title:"Your Wellbeing Matters Too",
      intro:"You deserve support during pregnancy, too. Making time for your health and feelings can help you stay present when the baby arrives.",
      your_experience:["Your feelings about the pregnancy are valid  -  even if they are complicated","Fear, uncertainty, financial worry, and grief about the relationship change are all normal","You do not have to pretend to feel ready if you do not","You are allowed to have a support system  -  friends, a therapist, other fathers","Your connection with the baby may grow over time, even after birth."],
      needs:[
        {need:"Social connection",action:"Do not isolate. Find other expectant or new fathers to talk to. Their experience normalizes yours."},
        {need:"Physical health",action:"Sleep, exercise, and eating well during pregnancy support your availability postpartum. You cannot show up depleted."},
        {need:"Emotional processing",action:"Find somewhere to process your feelings that is not her. A therapist, a close friend, a journal. Your emotions need a container too."},
        {need:"Relationship investment",action:"Date nights, non-baby conversations, physical affection, and laughter matter. Do not let the pregnancy consume the relationship."},
        {need:"Learning",action:"Read. Watch. Ask questions. Preparation reduces anxiety and increases confidence  -  for you and for her."},
      ],
      honest:"Most pregnancy content is written for mothers. You have been navigating a major life change with very little directed support. That is real. The fact that you are reading this guide is a significant act of investment in your family. That matters.",
      discussion:"How are you actually doing? Not 'fine'  -  actually. What do you need that you haven't asked for? Who in your life can you talk to about this honestly?",
    },
    es:{
      title:"Tu Bienestar También Importa",
      intro:"Tú también mereces apoyo durante el embarazo. Cuidar tu salud y tus emociones puede ayudarte a estar presente cuando nazca el bebé.",
      your_experience:["Tus sentimientos sobre el embarazo son válidos  -  incluso si son complicados","El miedo, la incertidumbre, la preocupación financiera y el duelo por el cambio de relación son normales","No tienes que fingir sentirte listo si no lo estás","Se te permite tener un sistema de apoyo  -  amigos, un terapeuta, otros padres","El vínculo con el bebé puede crecer poco a poco, incluso después del nacimiento."],
      needs:[
        {need:"Conexión social",action:"No te aísles. Encuentra otros padres expectantes o nuevos con quienes hablar."},
        {need:"Salud física",action:"El sueño, el ejercicio y la buena alimentación durante el embarazo apoyan tu disponibilidad postparto."},
        {need:"Procesamiento emocional",action:"Encuentra un lugar para procesar tus sentimientos que no sea ella. Un terapeuta, un amigo cercano, un diario."},
        {need:"Inversión en la relación",action:"Las citas, las conversaciones sin bebé, el afecto físico y la risa importan."},
        {need:"Aprendizaje",action:"Lee. Mira. Haz preguntas. La preparación reduce la ansiedad y aumenta la confianza."},
      ],
      honest:"La mayoría del contenido de embarazo está escrito para las madres. Has estado navegando un cambio de vida importante con muy poco apoyo dirigido a ti. El hecho de que estés leyendo esta guía es un acto significativo de inversión en tu familia.",
      discussion:"¿Cómo estás realmente? No 'bien'  -  realmente. ¿Qué necesitas que no has pedido? ¿Con quién en tu vida puedes hablar de esto honestamente?",
    },
    ht:{
      title:"Byennèt Ou Enpòtan Tou",
      intro:"Ou menm tou ou merite sipò pandan gwosès la. Lè w pran swen sante w ak santiman w, sa ka ede w rete prezan lè tibebe a fèt.",
      your_experience:["Santi ou sou gwosès la valid  -  menm si yo konpliye","Pè, ensetitid, enkyetid finansyè, ak dèy sou chanjman relasyon tout nòmal","Ou pa bezwen pretann santi ou pare si ou pa ye","Ou gen dwa gen yon sistèm sipò  -  zanmi, yon terapis, lòt papa","Lyen ant ou menm ak tibebe a ka devlope piti piti menm apre akouchman an."],
      needs:[
        {need:"Koneksyon sosyal",action:"Pa izole tèt ou. Jwenn lòt papa k ap tann oswa nouvo pou pale avèk yo."},
        {need:"Sante fizik",action:"Dòmi, egzèsis, ak manje byen pandan gwosès sipòte disponibilite ou apre akouchman."},
        {need:"Pwosesis emosyonèl",action:"Jwenn kote pou trete santi ou ki pa li. Yon terapis, yon zanmi pwòch, yon jounal."},
        {need:"Envestisman relasyon",action:"Dat lannuit, konvèsasyon san bebe, afeksyon fizik, ak ri enpòtan."},
        {need:"Aprann",action:"Li. Gade. Poze kesyon. Preparasyon diminye enkyetid epi ogmante konfyans."},
      ],
      honest:"Pifò kontni gwosès ekri pou manman yo. Ou ap navige yon gwo chanjman lavi ak très ti sipò dirije sou ou. Lefèt ke ou ap li gid sa a se yon akto enpòtan envestisman nan fanmi ou.",
      discussion:"Kijan ou reyèlman ye? Pa 'an fòm'  -  reyèlman. Kisa ou bezwen ou pa te mande? Avèk ki moun nan lavi ou ou ka pale sou sa onètman?",
    },
    fr:{
      title:"Votre Bien-être Compte Aussi",
      intro:"Vous aussi, vous méritez du soutien pendant la grossesse. Prendre soin de votre santé et de votre bien-être peut vous aider à rester disponible après la naissance.",
      your_experience:["Vos sentiments sur la grossesse sont valides  -  même s'ils sont compliqués","La peur, l'incertitude, les inquiétudes financières et le deuil du changement de relation sont tous normaux","Vous n'avez pas à prétendre vous sentir prêt si vous ne l'êtes pas","Vous êtes autorisé à avoir un système de soutien  -  amis, thérapeute, autres pères","Votre lien avec le bébé peut se construire progressivement, même après la naissance."],
      needs:[
        {need:"Connexion sociale",action:"Ne vous isolez pas. Trouvez d'autres futurs ou nouveaux pères à qui parler."},
        {need:"Santé physique",action:"Le sommeil, l'exercice et une bonne alimentation pendant la grossesse soutiennent votre disponibilité post-partum."},
        {need:"Traitement émotionnel",action:"Trouvez un endroit pour traiter vos sentiments qui n'est pas elle. Un thérapeute, un ami proche, un journal."},
        {need:"Investissement dans la relation",action:"Les sorties, les conversations sans bébé, l'affection physique et le rire comptent."},
        {need:"Apprentissage",action:"Lisez. Regardez. Posez des questions. La préparation réduit l'anxiété et augmente la confiance."},
      ],
      honest:"La plupart des contenus sur la grossesse sont écrits pour les mères. Vous naviguez un changement de vie majeur avec très peu de soutien dirigé vers vous. Le fait que vous lisiez ce guide est un acte significatif d'investissement dans votre famille.",
      discussion:"Comment allez-vous vraiment? Pas 'bien'  -  vraiment. De quoi avez-vous besoin que vous n'avez pas demandé? Avec qui dans votre vie pouvez-vous parler de cela honnêtement?",
    },
  },
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function DiscBox({text}){return <Reflection text={text}/>;}

function SectionWhy({ lang, C, ui }) {
  const d = DATA.why[lang];
  const clr = { green:C.green, teal:C.teal, blue:C.blue, gold:C.gold };
  return (
    <div>
      <div style={{ background:`${C.accent}10`, border:`1px solid ${C.accent}28`,
        borderRadius:12, padding:16, marginBottom:20 }}>
        <p style={{ fontSize:16, color:C.muted, lineHeight:1.75, margin:0 }}>{d.core}</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",
        gap:10, marginBottom:20 }}>
        {d.tips.map((s,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${clr[s.color]}30`,
            borderRadius:12, padding:16 }}>
            <h4 className="mb-1 text-lg font-bold" style={{color:clr[s.color]}}>{s.title}</h4>
            <p style={{color:C.muted}}>{s.text}</p>
          </div>
        ))}
      </div>
      <div style={{ background:`${C.blue}0d`, border:`1px solid ${C.blue}25`,
        borderRadius:14, padding:18, marginBottom:16 }}>
        <div style={{ fontSize:13, color:C.blue, fontFamily:"inherit",
          letterSpacing:"0.15em", marginBottom:10 }}>
          {lang==="en"?"WHAT SHE NEEDS FROM YOU":lang==="es"?"LO QUE ELLA NECESITA DE TI":
           lang==="ht"?"SA LI BEZWEN NAN MEN W":lang==="fr"?"CE QU’ELLE ATTEND DE VOUS":""}
        </div>
        {d.what_she_needs.map((item,i) => (
          <div key={i} style={{ display:"flex", gap:8, marginBottom:8 }}>
            <div style={{ width:4, height:4, borderRadius:"50%",
              background:C.blue, flexShrink:0, marginTop:5 }}/>
            <span style={{ fontSize:16, color:C.muted, lineHeight:1.55 }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ background:`${C.accent}0a`, border:`1px solid ${C.accent}22`,
        borderRadius:12, padding:16, marginBottom:14 }}>
        <p style={{ fontSize:16, color:C.muted, lineHeight:1.65, margin:0, fontStyle:"italic" }}>{d.honest}</p>
      </div>
      <DiscBox text={d.discussion} ui={ui} C={C}/>
    </div>
  );
}

function SectionTrimester({ tKey, lang, C, ui }) {
  const d = DATA[tKey][lang];
  const alert = warningCopy[lang];
  return (
    <div>
      <div style={{ background:`${C.green}0d`, border:`1px solid ${C.green}25`,
        borderRadius:12, padding:16, marginBottom:20 }}>
        <div style={{ fontSize:13, color:C.green, fontFamily:"inherit",
          marginBottom:8 }}>
          {lang==="en"?"WHAT SHE'S GOING THROUGH":lang==="es"?"POR LO QUE ESTÁ PASANDO":
           lang==="ht"?"KISA LI AP PASE":lang==="fr"?"CE QU'ELLE TRAVERSE":""}
        </div>
        <p style={{ fontSize:16, color:C.muted, lineHeight:1.7, margin:0 }}>{d.what_shes_going_through}</p>
      </div>
      <section className="mb-5 space-y-2 rounded-xl border-l-4 border-amber-600 bg-amber-50 p-4 text-slate-900 dark:border-amber-300 dark:bg-amber-950/40 dark:text-slate-100">
        <h4 className="font-bold">{alert.title}</h4>
        <p>{alert.signs}</p>
        <p>{alert.action}</p>
      </section>
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:20 }}>
        <div style={{ flex:"1 1 220px" }}>
          <div style={{ fontSize:13, color:C.faint, fontFamily:"inherit",
            letterSpacing:"0.15em", marginBottom:10 }}>
            {lang==="en"?"COMMON SYMPTOMS":lang==="es"?"SÍNTOMAS COMUNES":
             lang==="ht"?"SENTÒM KOURAN":lang==="fr"?"SYMPTÔMES COURANTS":""}
          </div>
          {d.key_symptoms.map((s,i) => (
            <div key={i} style={{ display:"flex", gap:8, marginBottom:7 }}>
              <div style={{ width:4, height:4, borderRadius:"50%",
                background:C.purple, flexShrink:0, marginTop:5 }}/>
              <span style={{ fontSize:16, color:C.muted, lineHeight:1.55 }}>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ flex:"1 1 220px" }}>
          <div style={{ fontSize:13, color:C.faint, fontFamily:"inherit",
            letterSpacing:"0.15em", marginBottom:10 }}>
            {lang==="en"?"YOUR ROLE":lang==="es"?"TU ROL":lang==="ht"?"WÒL OU":lang==="fr"?"VOTRE RÔLE":""}
          </div>
          {d.your_role.map((r,i) => (
            <div key={i} style={{ display:"flex", gap:10, marginBottom:9,
              background:`${C.accent}08`, border:`1px solid ${C.accent}18`,
              borderRadius:10, padding:"9px 12px" }}>
              <span style={{ fontSize:16, color:C.muted, lineHeight:1.55 }}>{r.action}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background:`${C.red}0a`, border:`1px solid ${C.red}22`,
        borderRadius:14, padding:16, marginBottom:14 }}>
        <div style={{ fontSize:13, color:C.red, fontFamily:"inherit",
          letterSpacing:"0.15em", marginBottom:10 }}>
          {ui.avoid.toUpperCase()}
        </div>
        {d.avoid.map((a,i) => (
          <div key={i} style={{ display:"flex", gap:8, marginBottom:6 }}>
            <div style={{ width:4, height:4, borderRadius:"50%",
              background:C.red, flexShrink:0, marginTop:5 }}/>
            <span style={{ fontSize:16, color:C.muted, lineHeight:1.5 }}>{a}</span>
          </div>
        ))}
      </div>
      <DiscBox text={d.discussion} ui={ui} C={C}/>
    </div>
  );
}

function SectionLaborPrep({ lang, C, ui }) {
  const d = DATA.labor_prep[lang];
  const [checked, setChecked] = useState({});
  const pColors = { essential:C.teal, high:C.purple, practical:C.blue };
  const pLabels = priorityLabels[lang];
  return (
    <div>
      <div style={{ background:`${C.accent}0d`, border:`1px solid ${C.accent}28`,
        borderRadius:12, padding:16, marginBottom:20 }}>
        <p style={{ fontSize:16, color:C.muted, lineHeight:1.7, margin:0 }}>{d.intro}</p>
      </div>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:13, color:C.faint, fontFamily:"inherit",
          letterSpacing:"0.15em", marginBottom:12 }}><GuideText>PREPARATION CHECKLIST</GuideText></div>
        {d.checklist.map((item,i) => {
          const clr = pColors[item.priority];
          const isDone = !!checked[i];
          return (
            <button type="button" aria-pressed={isDone} key={i} onClick={()=>setChecked(p=>({...p,[i]:!p[i]}))}
              className="mb-2 flex min-h-12 w-full items-start gap-3 rounded-xl border p-3 text-left"
              style={{background:isDone?C.green+"0a":C.cardAlt,borderColor:isDone?C.green:C.border}}>
              <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2"
                style={{color:isDone?C.green:clr}}>{isDone && "✓"}</span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold" style={{color:clr}}>{pLabels[item.priority]}</span>
                <span className={isDone?"line-through":""} style={{color:C.muted}}>{item.task}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div style={{ fontSize:13, color:C.faint, fontFamily:"inherit",
        letterSpacing:"0.15em", marginBottom:12 }}>
        {lang==="en"?"WHAT TO SAY IN THE MOMENT":lang==="es"?"QUÉ DECIR EN EL MOMENTO":
         lang==="ht"?"KISA POU DI NAN MOMAN AN":lang==="fr"?"QUOI DIRE DANS LE MOMENT":""}
      </div>
      {d.language.map((item,i) => (
        <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`,
          borderRadius:12, padding:14, marginBottom:10 }}>
          <div style={{ fontSize:13, color:C.faint, fontFamily:"inherit",
            marginBottom:6 }}><GuideText>WHEN</GuideText>: {item.situation}</div>
          <div style={{ background:`${C.green}0d`, border:`1px solid ${C.green}22`,
            borderRadius:8, padding:"10px 12px" }}>
            <div style={{ fontSize:13, color:C.green, fontFamily:"inherit",
              marginBottom:5 }}><GuideText>SAY</GuideText></div>
            <p style={{ fontSize:16, color:C.muted, lineHeight:1.65, margin:0,
              fontStyle:"italic" }}>{item.say}</p>
          </div>
        </div>
      ))}
      <DiscBox text={d.discussion} ui={ui} C={C}/>
    </div>
  );
}

function SectionHospital({ lang, C, ui }) {
  const d = DATA.hospital[lang];
  const [open, setOpen] = useState(null);
  const clrMap = { teal:C.teal, blue:C.blue, purple:C.purple, orange:C.orange, green:C.green, pink:C.pink };
  return (
    <div>
      <div style={{ background:`${C.teal}0d`, border:`1px solid ${C.teal}25`,
        borderRadius:12, padding:16, marginBottom:20 }}>
        <p style={{ fontSize:16, color:C.muted, lineHeight:1.65, margin:0 }}>{d.intro}</p>
      </div>
      {d.phases.map((phase,i) => {
        const clr = clrMap[phase.color];
        const isOpen = open===i;
        return (
          <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{phase.phase}</Disclosure>
        {isOpen && <p style={{ fontSize:16, color:C.muted, lineHeight:1.65,
              margin:"12px 0 0", paddingTop:12,
              borderTop:`1px solid ${clr}20` }}>{phase.role}</p>}
          </div>
        );
      })}
      <DiscBox text={d.discussion} ui={ui} C={C}/>
    </div>
  );
}

function SectionMistakes({ lang, C, ui }) {
  const d = DATA.mistakes[lang];
  const [open, setOpen] = useState(null);
  return (
    <div>
      <p style={{ fontSize:16, color:C.muted, lineHeight:1.75, marginBottom:20 }}>{d.intro}</p>
      {d.items.map((item,i) => {
        const isOpen = open===i;
        return (
          <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{item.mistake}</Disclosure>
        {isOpen && (
              <div style={{ marginTop:14, paddingTop:14, borderTop:`1px solid ${C.orange}20`,
                display:"flex", gap:12, flexWrap:"wrap" }}>
                <div style={{ flex:"1 1 190px", background:`${C.red}08`,
                  border:`1px solid ${C.red}20`, borderRadius:10, padding:12 }}>
                  <div style={{ fontSize:13, color:C.red, fontFamily:"inherit",
                    marginBottom:5 }}><GuideText>IMPACT</GuideText></div>
                  <p style={{ fontSize:16, color:C.muted, lineHeight:1.6, margin:0 }}>{item.impact}</p>
                </div>
                <div style={{ flex:"1 1 190px", background:`${C.green}08`,
                  border:`1px solid ${C.green}20`, borderRadius:10, padding:12 }}>
                  <div style={{ fontSize:13, color:C.green, fontFamily:"inherit",
                    marginBottom:5 }}><GuideText>INSTEAD</GuideText></div>
                  <p style={{ fontSize:16, color:C.muted, lineHeight:1.65, margin:0,
                    fontStyle:"italic" }}>{item.fix}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <DiscBox text={d.discussion} ui={ui} C={C}/>
    </div>
  );
}

function SectionWellness({ lang, C, ui }) {
  const d = DATA.wellness[lang];
  return (
    <div>
      <p style={{ fontSize:16, color:C.muted, lineHeight:1.75, marginBottom:20 }}>{d.intro}</p>
      <div style={{ background:`${C.blue}0d`, border:`1px solid ${C.blue}25`,
        borderRadius:14, padding:18, marginBottom:20 }}>
        <div style={{ fontSize:13, color:C.blue, fontFamily:"inherit",
          marginBottom:10 }}>
          {lang==="en"?"YOUR EXPERIENCE IS REAL":lang==="es"?"TU EXPERIENCIA ES REAL":
           lang==="ht"?"EKSPERYANS OU REYÈL":lang==="fr"?"VOTRE EXPÉRIENCE EST RÉELLE":""}
        </div>
        {d.your_experience.map((item,i) => (
          <div key={i} style={{ display:"flex", gap:8, marginBottom:7 }}>
            <div style={{ width:4, height:4, borderRadius:"50%",
              background:C.blue, flexShrink:0, marginTop:5 }}/>
            <span style={{ fontSize:16, color:C.muted, lineHeight:1.55 }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:20 }}>
        {d.needs.map((item,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${C.accent}20`,
            borderRadius:12, padding:"12px 16px", display:"flex", flexWrap:"wrap", gap:10 }}>
            <div style={{ background:`${C.accent}18`, border:`1px solid ${C.accent}30`,
              borderRadius:8, padding:"5px 10px", fontSize:13, color:C.accent,
              fontFamily:"inherit", maxWidth:"100%", alignSelf:"flex-start" }}>
              {item.need}
            </div>
            <p style={{ flex:"1 1 230px", minWidth:0, fontSize:16, color:C.muted, lineHeight:1.6, margin:0 }}>{item.action}</p>
          </div>
        ))}
      </div>
      <div style={{ background:`${C.accent}0a`, border:`1px solid ${C.accent}22`,
        borderRadius:12, padding:16, marginBottom:14 }}>
        <p style={{ fontSize:16, color:C.muted, lineHeight:1.7, margin:0, fontStyle:"italic" }}>{d.honest}</p>
      </div>
      <DiscBox text={d.discussion} ui={ui} C={C}/>
    </div>
  );
}

export default function PartnerTrimesterGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }) {
  const [lang, setLang] = useState(language);
  useEffect(() => setLang(language), [language]);
  const changeLanguage = (nextLanguage) => {
    setLang(nextLanguage);
    onLanguageChange(nextLanguage);
  };
  const [section, setSection] = useState(activeSection);
  useEffect(() => setSection(activeSection), [activeSection]);
  const [dark, setDark] = usePartnerGuideTheme(darkMode, onToggleTheme);
  const C = dark ? palettes.dark : palettes.light;
  const ui = UI[lang];
  const navLabels = NAV[lang];
  useEffect(() => onSectionLabelsChange?.(navLabels), [navLabels, onSectionLabelsChange]);

  const kpis = [
    {value:navLabels.length,label:{en:"Sections",es:"Secciones",ht:"Seksyon",fr:"Sections"}[lang]},
    {value:DATA.labor_prep[lang].checklist.length,label:{en:"Preparation tasks",es:"Tareas de preparación",ht:"Travay pou prepare",fr:"Préparatifs"}[lang]},
    {value:DATA.mistakes[lang].items.length,label:{en:"Common mistakes",es:"Errores comunes",ht:"Erè ki fèt souvan",fr:"Erreurs courantes"}[lang]},
    {value:Object.keys(NAV).length,label:{en:"Languages",es:"Idiomas",ht:"Lang",fr:"Langues"}[lang]},
  ];

  const renderSection = () => {
    switch(section) {
      case 0: return <SectionWhy lang={lang} C={C} ui={ui}/>;
      case 1: return <SectionTrimester tKey="t1" lang={lang} C={C} ui={ui}/>;
      case 2: return <SectionTrimester tKey="t2" lang={lang} C={C} ui={ui}/>;
      case 3: return <SectionTrimester tKey="t3" lang={lang} C={C} ui={ui}/>;
      case 4: return <SectionLaborPrep lang={lang} C={C} ui={ui}/>;
      case 5: return <SectionHospital lang={lang} C={C} ui={ui}/>;
      case 6: return <SectionMistakes lang={lang} C={C} ui={ui}/>;
      case 7: return <SectionWellness lang={lang} C={C} ui={ui}/>;
      default: return <SectionWhy lang={lang} C={C} ui={ui}/>;
    }
  };

  const chapter=<GuideReader key={section} guideId="partner-trimester-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={ui.title} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
