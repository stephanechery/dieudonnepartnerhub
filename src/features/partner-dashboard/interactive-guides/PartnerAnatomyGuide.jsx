import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["The Pregnant Body","Trimester by Trimester","The Cervix Explained","Fetal Positioning","Labor Progress","Reading the Monitors","Navigating Appointments","Medical Glossary"],
  es:["El cuerpo durante el embarazo","Trimestre por trimestre","El cuello uterino","Posición del bebé","Progreso del parto","Cómo leer los monitores","Las citas prenatales","Glosario médico"],
  ht:["Kò a pandan gwosès","Trimès pa trimès","Kòl matris la","Pozisyon tibebe a","Ki jan tranche a ap vanse","Sa monitè yo montre","Randevou pandan gwosès","Glosè medikal"],
  fr:["Le corps pendant la grossesse","Trimestre par trimestre","Le col de l’utérus","La position du bébé","La progression du travail","Comprendre les moniteurs","Les consultations prénatales","Glossaire médical"],
};


const BODY_OVERVIEW={
  en:{
    intro:"What happens inside her body can be hard to picture. Learn what the placenta and cervix do so you can follow the conversation at appointments and ask how she wants you to help.",
    warning:"If fluid leaks or she thinks her water has broken, seek medical care right away, even without contractions.",
    systems:[
      {name:"The uterus",color:"pink",desc:"This muscular organ grows with the baby. During labor its contractions help open the cervix and move the baby down the birth canal."},
      {name:"The placenta",color:"green",desc:"It attaches to the wall of the uterus. Through the umbilical cord it supplies oxygen and nutrients and carries waste away. It also makes hormones that support pregnancy. The placenta comes out after the baby is born."},
      {name:"Amniotic fluid",color:"blue",desc:"Fluid in the sac cushions the baby, steadies the temperature and allows movement. It helps the lungs develop as the baby practices breathing. Water can break before contractions start, in a gush or a trickle."},
      {name:"The cervix",color:"purple",desc:"The lower end of the uterus opens into the vagina. As labor approaches, the cervix usually softens, thins and opens. When she agrees to an exam, the care team can check these changes. Full dilation is about 10 cm."},
      {name:"The umbilical cord",color:"teal",desc:"The cord carries blood between the baby and placenta. Waiting briefly before clamping can allow more blood to reach the baby. Ask when delayed clamping would be appropriate."},
    ],
    discussion:"What surprised you about how pregnancy works? What would you like the care team to explain?",
  },
  es:{
    intro:"Es difícil imaginar lo que ocurre dentro del cuerpo durante el embarazo. Saber qué hacen la placenta y el cuello uterino puede ayudarte a seguir la conversación en las citas y a preguntarle cómo quiere que la apoyes.",
    warning:"Si pierde líquido o cree que se le rompió la bolsa, busquen atención médica de inmediato, incluso si no hay contracciones.",
    systems:[
      {name:"El útero",color:"pink",desc:"Este órgano muscular crece con el bebé. Durante el parto, las contracciones ayudan a abrir el cuello uterino y a que el bebé descienda por el canal del parto."},
      {name:"La placenta",color:"green",desc:"Se adhiere a la pared del útero. A través del cordón umbilical, lleva oxígeno y nutrientes al bebé y retira los desechos. También produce hormonas que ayudan a mantener el embarazo. La placenta sale después de que nace el bebé."},
      {name:"El líquido amniótico",color:"blue",desc:"El líquido de la bolsa protege al bebé, mantiene estable la temperatura y le permite moverse. Ayuda a desarrollar los pulmones mientras el bebé practica movimientos respiratorios. La bolsa puede romperse antes de que empiecen las contracciones. El líquido puede salir de golpe o gota a gota."},
      {name:"El cuello uterino",color:"purple",desc:"La parte inferior del útero se abre hacia la vagina. Al acercarse el parto, suele ablandarse, adelgazar y abrirse. Si ella acepta un examen, el equipo puede evaluar estos cambios. La dilatación completa es de unos 10 cm."},
      {name:"El cordón umbilical",color:"teal",desc:"Transporta sangre entre el bebé y la placenta. Esperar un poco antes de pinzarlo permite que llegue más sangre al bebé. Pregunten en qué casos conviene esperar."},
    ],
    discussion:"¿Qué te ha sorprendido sobre el embarazo? ¿Qué te gustaría que te explicara el equipo de salud?",
  },
  ht:{
    intro:"Li pa toujou fasil pou w imajine sa k ap pase nan kò li pandan gwosès la. Lè w konnen wòl plasenta a ak kòl matris la, sa ede w suiv sa ekip swen an ap di nan randevou yo. Mande l ki jan li ta renmen w ede l.",
    warning:"Si l ap pèdi likid oswa li panse dlo l kase, chèche swen medikal tousuit, menm si li poko gen kontraksyon.",
    systems:[
      {name:"Matris la",color:"pink",desc:"Se yon ògàn ki fèt ak misk. Li grandi ansanm ak tibebe a. Pandan tranche, kontraksyon yo ede kòl matris la louvri epi yo ede tibebe a desann pou l fèt."},
      {name:"Plasenta a",color:"green",desc:"Li kole nan pawa matris la. Atravè kòd lonbrit la, li bay tibebe a oksijèn ak eleman nitritif epi li retire dechè yo. Li pwodui òmòn ki soutni gwosès la tou. Plasenta a soti apre tibebe a fin fèt."},
      {name:"Likid amniyotik la",color:"blue",desc:"Likid ki nan sak la pwoteje tibebe a, kenbe tanperati a estab epi pèmèt li bouje. Li ede poumon yo devlope lè tibebe a ap fè mouvman pou l aprann respire. Dlo a ka kase anvan kontraksyon yo kòmanse. Li ka koule yon sèl kou oswa gout pa gout."},
      {name:"Kòl matris la",color:"purple",desc:"Se pati anba matris la ki louvri sou vajen an. Lè akouchman an ap pwoche, li konn vin mou, li vin pi mens epi li louvri. Si li dakò fè yon egzamen, ekip swen an ka verifye chanjman sa yo. Lè kòl la louvri nèt, li mezire anviwon 10 cm."},
      {name:"Kòd lonbrit la",color:"teal",desc:"San sikile ant tibebe a ak plasenta a nan kòd lonbrit la. Si ekip la tann yon ti tan anvan li mete pens sou kòd la, plis san ka pase nan kò tibebe a. Mande ekip la ki lè li bon pou yo tann."},
    ],
    discussion:"Ki sa ki pi etone w sou gwosès la? Ki sa w ta renmen ekip swen an esplike w?",
  },
  fr:{
    intro:"Il peut être difficile de se représenter ce qui se passe dans son corps. Comprendre le rôle du placenta et du col de l’utérus vous aidera à suivre les échanges en consultation. Demandez-lui comment elle souhaite que vous l’accompagniez.",
    warning:"Si elle perd du liquide ou pense avoir perdu les eaux, consultez immédiatement, même en l’absence de contractions.",
    systems:[
      {name:"L’utérus",color:"pink",desc:"Cet organe musculaire grandit avec le bébé. Pendant le travail, les contractions aident le col à s’ouvrir et le bébé à descendre dans les voies génitales."},
      {name:"Le placenta",color:"green",desc:"Il se fixe à la paroi de l’utérus. Par le cordon ombilical, il apporte au bébé de l’oxygène et des nutriments et évacue les déchets. Il produit aussi des hormones qui soutiennent la grossesse. Le placenta est expulsé après la naissance."},
      {name:"Le liquide amniotique",color:"blue",desc:"Le liquide de la poche protège le bébé, maintient une température stable et lui permet de bouger. Il contribue au développement des poumons quand le bébé fait des mouvements respiratoires. La poche des eaux peut se rompre avant les contractions. Le liquide peut couler d’un coup ou goutte à goutte."},
      {name:"Le col de l’utérus",color:"purple",desc:"La partie basse de l’utérus s’ouvre sur le vagin. À l’approche du travail, le col se ramollit, s’amincit et s’ouvre progressivement. Si elle accepte un examen, l’équipe peut évaluer ces changements. La dilatation complète est d’environ 10 cm."},
      {name:"Le cordon ombilical",color:"teal",desc:"Le sang circule entre le bébé et le placenta par le cordon. Attendre un peu avant de le clamper peut permettre au bébé de recevoir davantage de sang. Demandez dans quels cas ce délai est indiqué."},
    ],
    discussion:"Qu’est-ce qui vous a surpris au sujet de la grossesse ? Que souhaiteriez-vous que l’équipe soignante vous explique ?",
  },
};

const CERVIX={
  en:{
    intro:"Dilation describes the opening of the cervix. Effacement describes how thin it is. These are two parts of the picture, not a countdown to birth.",
    concepts:[
      {term:"Effacement",number:"0–100%",color:"blue",explain:"The cervix shortens and thins. At 0% it has not thinned yet. At 100% it has thinned completely. This may start before the cervix opens."},
      {term:"Dilation",number:"0–10 cm",color:"green",explain:"The cervix opens from closed to about 10 cm. In the U.S., care teams generally consider 6 cm the start of active labor. Ask the team what to expect before pushing."},
      {term:"Station",number:"− / 0 / +",color:"purple",explain:"Station describes how far the baby has moved down. At zero, the leading part is level with two bony points in the pelvis called the ischial spines. Negative numbers mean above them, positive numbers below. Scales vary."},
      {term:"Cervical position",number:"Front or back",color:"teal",explain:"The cervix may point toward the back (posterior) and then move forward (anterior). Position alone cannot tell you how labor is going."},
    ],
    partner_notes:[
      "At 4 cm she may still be in early labor. Acknowledge the effort it took to get there.",
      "Opening a few centimeters can take hours. Progress often speeds up later.",
      "An exam tells you where things stand now. It cannot predict a birth time.",
      "The time from 5 cm to pushing varies. Avoid comparing her with anyone else.",
      "If you hear “no change,” ask what the team is checking and what she wants to know.",
    ],
    discussion:"Has the team explained what they found at each exam? Which numbers do you still have questions about?",
  },
  es:{
    intro:"La dilatación indica cuánto se ha abierto el cuello uterino. El borramiento indica cuánto se ha adelgazado. Estos datos no predicen cuándo nacerá el bebé.",
    concepts:[
      {term:"Borramiento",number:"0–100%",color:"blue",explain:"El cuello uterino se acorta y se adelgaza. Al 0% todavía no se ha adelgazado. Al 100% se ha borrado por completo. Esto puede empezar antes de la dilatación."},
      {term:"Dilatación",number:"0–10 cm",color:"green",explain:"El cuello uterino pasa de estar cerrado a abrirse unos 10 cm. En EE. UU., el equipo suele considerar que la fase activa comienza a los 6 cm. Pregunten qué esperar antes de pujar."},
      {term:"Estación",number:"− / 0 / +",color:"purple",explain:"Indica cuánto ha bajado el bebé. En la estación cero, la parte que sale primero está a la altura de dos puntos óseos de la pelvis llamados espinas ciáticas. Los números negativos indican que está por encima y los positivos, por debajo. Las escalas varían."},
      {term:"Posición del cuello",number:"Hacia delante o atrás",color:"teal",explain:"El cuello uterino puede apuntar hacia atrás (posición posterior) y luego hacia delante (anterior). La posición por sí sola no indica cómo va el parto."},
    ],
    partner_notes:[
      "Con 4 cm puede estar aún en la fase inicial del parto. Reconoce el esfuerzo que ha hecho.",
      "Dilatar unos centímetros puede llevar horas. A menudo el ritmo se acelera después.",
      "El examen describe el momento actual. No predice la hora del nacimiento.",
      "El tiempo entre los 5 cm y los pujos varía. Evita compararla con otras personas.",
      "Si oyes que no hay cambios, pregunta qué está evaluando el equipo y qué le gustaría saber a ella.",
    ],
    discussion:"¿Les han explicado los resultados de cada examen? ¿Qué cifras todavía les generan dudas?",
  },
  ht:{
    intro:"Dilatasyon di konbyen kòl matris la louvri. Efasman di nan ki pwen li vin mens. Chif sa yo pa ka di kilè tibebe a ap fèt.",
    concepts:[
      {term:"Efasman",number:"0–100%",color:"blue",explain:"Kòl matris la vin pi kout epi pi mens. Lè li nan 0%, li poko vin pi mens. Lè li nan 100%, li fin efase nèt. Sa ka kòmanse anvan kòl la louvri."},
      {term:"Dilatasyon",number:"0–10 cm",color:"green",explain:"Kòl matris la soti nan eta fèmen pou l louvri jiska anviwon 10 cm. Ozetazini, ekip swen yo jeneralman konsidere faz aktif tranche a kòmanse nan 6 cm. Mande ekip la ki sa pou n atann anvan li pouse."},
      {term:"Nivo tibebe a",number:"− / 0 / +",color:"purple",explain:"Nivo a di jis ki kote tibebe a desann. Nan nivo zewo, pati kò tibebe a k ap soti an premye a rive nan wotè de pwent zo nan basen an. Chif negatif vle di li pi wo, chif pozitif vle di li pi ba. Echèl yo ka diferan."},
      {term:"Pozisyon kòl la",number:"Devan oswa dèyè",color:"teal",explain:"Kòl matris la ka bay sou dèyè epi li vin bay sou devan. Pozisyon an pou kont li pa di ki jan tranche a ap vanse."},
    ],
    partner_notes:[
      "Lè kòl la louvri 4 cm, li ka toujou nan kòmansman tranche a. Rekonèt tout efò li fè.",
      "Sa ka pran plizyè èdtan pou kòl la louvri kèk santimèt. Souvan li louvri pi vit apre sa.",
      "Egzamen an montre kote li ye kounye a. Li pa ka di ki lè tibebe a ap fèt.",
      "Tan ki pase ant 5 cm ak moman li kòmanse pouse a varye. Pa konpare l ak lòt moun.",
      "Si yo di pa gen chanjman, mande ekip la ki sa y ap verifye epi mande l ki sa li vle konnen.",
    ],
    discussion:"Èske ekip la esplike nou sa yo jwenn nan chak egzamen? Sou ki chif nou ta renmen poze kesyon toujou?",
  },
  fr:{
    intro:"La dilatation indique à quel point le col est ouvert. L’effacement décrit son amincissement. Ces mesures ne permettent pas de prédire l’heure de la naissance.",
    concepts:[
      {term:"Effacement",number:"0–100 %",color:"blue",explain:"Le col se raccourcit et s’amincit. À 0 %, il n’a pas encore commencé à s’amincir. À 100 %, il est complètement effacé. Ce processus peut commencer avant la dilatation."},
      {term:"Dilatation",number:"0–10 cm",color:"green",explain:"Le col passe de fermé à une ouverture d’environ 10 cm. Aux États-Unis, on situe généralement le début de la phase active à 6 cm. Demandez à l’équipe à quoi vous attendre avant les poussées."},
      {term:"Station",number:"− / 0 / +",color:"purple",explain:"Elle décrit la descente du bébé. À zéro, la partie qui se présente en premier se trouve au niveau de deux repères osseux du bassin, les épines sciatiques. Les chiffres négatifs indiquent qu’elle est au-dessus, les positifs en dessous. Les échelles varient."},
      {term:"Position du col",number:"Vers l’avant ou l’arrière",color:"teal",explain:"Le col peut être orienté vers l’arrière (position postérieure), puis vers l’avant (position antérieure). Cette position ne suffit pas pour juger de la progression du travail."},
    ],
    partner_notes:[
      "À 4 cm, elle peut encore être en début de travail. Reconnaissez les efforts qu’elle a déjà fournis.",
      "La dilatation peut prendre plusieurs heures pour quelques centimètres. Elle s’accélère souvent ensuite.",
      "L’examen décrit la situation actuelle. Il ne prédit pas l’heure de la naissance.",
      "Le délai entre 5 cm et les poussées varie. Évitez les comparaisons.",
      "Si vous entendez « pas de changement », demandez ce que l’équipe évalue et ce que votre partenaire aimerait savoir.",
    ],
    discussion:"L’équipe vous a-t-elle expliqué les résultats de chaque examen ? Sur quels chiffres avez-vous encore des questions ?",
  },
};

const GLOSSARY={
  en:[
    {term:"Braxton Hicks",def:"Practice contractions that tighten and release without progressing. Usually irregular and not intensifying. Real labor contractions get longer, stronger, and closer together."},
    {term:"Effacement",def:"Thinning and shortening of the cervix, described from 0% to 100%."},
    {term:"Dilation",def:"Opening of the cervix. At about 10 cm it is fully open."},
    {term:"Station",def:"How far the baby has moved down in relation to bony points in the pelvis."},
    {term:"Fundal height",def:"Measurement from pubic bone to top of uterus in centimeters. Roughly correlates with weeks of pregnancy."},
    {term:"Crowning",def:"When the baby’s head is visible at the vaginal opening and no longer slips back between pushes."},
    {term:"Engagement / lightening",def:"The baby moves down into the pelvis. Breathing may feel easier and pelvic pressure may increase."},
    {term:"Bloody show",def:"Mucus streaked with a little blood as the cervix changes. Bleeding beyond spotting needs immediate medical care."},
    {term:"Rupture of membranes",def:"Water breaking, in a gush or a trickle. Seek care immediately, even without contractions."},
    {term:"Oxytocin",def:"The hormone that drives contractions. Synthetic oxytocin (Pitocin) is used to induce or augment labor."},
    {term:"Epidural",def:"Regional anesthesia injected into the epidural space in the lower back. Reduces or eliminates pain below the injection site."},
    {term:"VBAC",def:"A vaginal birth after a previous cesarean. Trying labor after a cesarean is called TOLAC."},
    {term:"Meconium",def:"Baby's first bowel movement. If present in amniotic fluid before birth, providers monitor closely."},
    {term:"Apgar score",def:"A check of how the newborn is doing, usually at 1 and 5 minutes. Scores range from 0 to 10. Ask the team what the score means."},
  ],
  es:[
    {term:"Contracciones de Braxton Hicks",def:"Contracciones de práctica que se tensan y liberan sin progresar. Generalmente irregulares. Las contracciones reales se vuelven más largas, fuertes y cercanas."},
    {term:"Borramiento",def:"El cuello uterino se acorta y se adelgaza. Se expresa del 0% al 100%."},
    {term:"Dilatación",def:"Apertura del cuello uterino. Al llegar a unos 10 cm está completamente abierto."},
    {term:"Estación",def:"Cuánto ha descendido el bebé en relación con unos puntos óseos de la pelvis."},
    {term:"Altura uterina",def:"Distancia en centímetros entre el pubis y la parte superior del útero. Ayuda a evaluar el crecimiento del bebé."},
    {term:"Coronamiento",def:"La cabeza del bebé se ve en la abertura vaginal y ya no retrocede entre pujos."},
    {term:"Encajamiento y descenso",def:"El bebé baja hacia la pelvis. Puede resultar más fácil respirar y aumentar la presión en la pelvis."},
    {term:"Expulsión del tapón con sangre",def:"Moco con pequeñas vetas de sangre cuando cambia el cuello uterino. Si el sangrado es más que un manchado, busquen atención médica de inmediato."},
    {term:"Ruptura de membranas",def:"La bolsa se rompe y el líquido puede salir de golpe o gota a gota. Busquen atención de inmediato, aunque no haya contracciones."},
    {term:"Oxitocina",def:"Hormona que provoca contracciones. Se puede usar oxitocina sintética (Pitocin) para iniciar o reforzar el trabajo de parto."},
    {term:"Epidural",def:"Anestesia regional que reduce o elimina el dolor debajo del sitio de inyección."},
    {term:"Parto vaginal después de una cesárea (VBAC)",def:"Nacimiento por vía vaginal tras una cesárea previa. El intento de trabajo de parto después de una cesárea se conoce como TOLAC."},
    {term:"Meconio",def:"Las primeras heces del bebé. Si aparecen en el líquido amniótico antes del nacimiento, el equipo vigila al bebé de cerca."},
    {term:"Puntuación de Apgar",def:"Evaluación del recién nacido, normalmente al minuto y a los 5 minutos de nacer. La puntuación va de 0 a 10. Pregunten al equipo qué significa."},
  ],
  ht:[
    {term:"Kontraksyon Braxton Hicks",def:"Matris la sere epi li lage. Souvan kontraksyon sa yo pa regilye. Lè tranche kòmanse, kontraksyon yo konn dire pi lontan, vin pi fò epi vin pi souvan."},
    {term:"Efasman",def:"Kòl matris la vin pi kout epi pi mens. Yo mezire chanjman sa a ant 0% ak 100%."},
    {term:"Dilatasyon",def:"Kantite santimèt kòl matris la louvri. Lè li rive nan anviwon 10 cm, li louvri nèt."},
    {term:"Nivo tibebe a",def:"Jis ki kote tibebe a desann parapò ak de pwent zo nan basen an."},
    {term:"Wotè matris la",def:"Distans an santimèt ant zo devan basen an ak tèt matris la. Sa ede ekip la suiv jan tibebe a ap grandi."},
    {term:"Tèt tibebe a parèt",def:"Yo ka wè tèt tibebe a nan ouvèti vajen an epi tèt la pa rantre ankò lè manman an sispann pouse pou yon ti moman."},
    {term:"Tibebe a desann nan basen an",def:"Lè tibebe a desann, li ka vin pi fasil pou manman an respire epi li ka santi plis presyon nan basen an."},
    {term:"Glè ki gen tras san",def:"Ka gen yon ti tras san nan glè a lè kòl matris la ap chanje. Si gen plis pase kèk ti tach san, chèche swen medikal tousuit."},
    {term:"Dlo kase",def:"Likid la ka soti yon sèl kou oswa gout pa gout. Chèche swen tousuit menm si li poko gen kontraksyon."},
    {term:"Oksitosin",def:"Òmòn ki fè matris la kontrakte. Ekip swen an ka sèvi ak oksitosin sentetik (Pitocin) pou fè tranche kòmanse oswa ranfòse kontraksyon yo."},
    {term:"Epidiral",def:"Yon kalite anestezi yo bay nan do pou diminye doulè pandan tranche."},
    {term:"Akouchman nan vajen apre sezaryèn (VBAC)",def:"Tibebe a fèt nan vajen apre manman an te fè yon sezaryèn anvan sa. Lè li eseye akouche nan vajen apre yon sezaryèn, yo rele sa TOLAC."},
    {term:"Mekonyòm",def:"Premye poupou tibebe a. Si li nan likid amniyotik la anvan tibebe a fèt, ekip swen an suiv tibebe a deprè."},
    {term:"Nòt Apgar",def:"Yo evalye kijan tibebe a ye, anjeneral 1 minit ak 5 minit apre li fèt. Nòt la soti nan 0 rive nan 10. Mande ekip la sa li vle di."},
  ],
  fr:[
    {term:"Contractions de Braxton Hicks",def:"L’utérus se contracte puis se relâche, souvent de façon irrégulière. Pendant le travail, les contractions ont tendance à durer plus longtemps, à s’intensifier et à se rapprocher."},
    {term:"Effacement",def:"Raccourcissement et amincissement du col, mesurés de 0 à 100 %."},
    {term:"Dilatation",def:"Ouverture du col de l’utérus. La dilatation est complète vers 10 cm."},
    {term:"Station",def:"Niveau de descente du bébé par rapport à deux repères osseux du bassin."},
    {term:"Hauteur utérine",def:"Mesure de l'os pubien au sommet de l'utérus. Correspond approximativement aux semaines de grossesse."},
    {term:"Couronnement",def:"La tête du bébé est visible à l’entrée du vagin et ne remonte plus entre les poussées."},
    {term:"Engagement et descente",def:"Le bébé descend dans le bassin. La respiration peut devenir plus facile et la pression dans le bassin augmenter."},
    {term:"Pertes de glaire teintée de sang",def:"La glaire peut contenir des traces de sang quand le col se modifie. Si le saignement dépasse quelques traces, consultez immédiatement."},
    {term:"Rupture de la poche des eaux",def:"Le liquide peut couler d’un coup ou goutte à goutte. Consultez immédiatement, même sans contractions."},
    {term:"Ocytocine",def:"Hormone qui déclenche les contractions. L’équipe peut utiliser de l’ocytocine de synthèse (Pitocin) pour déclencher ou renforcer le travail."},
    {term:"Péridurale",def:"Anesthésie régionale qui réduit ou élimine la douleur sous le site d'injection."},
    {term:"Accouchement vaginal après césarienne (AVAC, VBAC en anglais)",def:"Naissance par voie vaginale après une césarienne antérieure. La tentative de travail après césarienne est appelée TOLAC en anglais."},
    {term:"Méconium",def:"Premières selles du bébé. Si elles sont présentes dans le liquide amniotique avant la naissance, l’équipe surveille le bébé de près."},
    {term:"Score d’Apgar",def:"Évaluation de l’état du bébé, généralement à 1 et 5 minutes de vie. Le score va de 0 à 10. Demandez à l’équipe ce qu’il signifie."},
  ],
};

const GENERIC={
  en:{
    1:{title:"How the baby develops",text:"In the first trimester, the nervous system, heart, limbs and other organs begin to form. By the end of pregnancy week 10, the embryo is called a fetus. In the second trimester the baby grows quickly, develops hearing and sleep patterns, and she may start to feel movement. In the third trimester the brain and lungs continue to mature, the baby gains fat and often turns head down. Ask her which appointments she would like you to attend."},
    3:{title:"Which way is the baby facing?",text:"A head-down baby can face her back (occiput anterior) or her front (occiput posterior). A posterior position can contribute to back pain in labor. If she wants help, ask about changing positions or gentle hip pressure. In a breech presentation the bottom or feet come first. A transverse baby lies sideways. The team checks the baby’s position late in pregnancy and can explain how it affects birth options, including a possible cesarean."},
    4:{title:"Three stages, different rhythms",text:"First, the cervix thins and opens. Early labor can take hours. The active phase generally starts at about 6 cm in the U.S. The last part of dilation, sometimes called transition, can feel intense. Second, from full dilation at about 10 cm until birth, the team helps her decide when to push. Third, the placenta comes out. Progress is not a fixed number of centimeters per hour. If things slow down, ask what the team is watching for."},
    5:{title:"What the traces show",text:"External monitors track the baby’s heart rate and when contractions start and end. The height of a peak does not reliably measure contraction strength. A usual baseline is 110 to 160 beats per minute. Brief increases are called accelerations. Slowing is called a deceleration. The team checks the whole pattern, including when changes happen in relation to contractions. You do not need to interpret the monitor. If something worries you, tell the nurse right away."},
    6:{title:"Preparing together",text:"Ask which visits she wants you to join, including the anatomy ultrasound (often at 18–22 weeks), third-trimester visits and U.S. group B strep screening (usually in week 36 or 37). Prepare two questions. If she wants, take notes and ask what measurements such as blood pressure, fundal height or dilation mean for her. Give her time to speak. If she asks you to help and there is time, ask: What are the options? Is it safe to wait? Follow her decision. Never delay urgent care."},
  },
  es:{
    1:{title:"Cómo se desarrolla el bebé",text:"En el primer trimestre empiezan a formarse el sistema nervioso, el corazón, las extremidades y otros órganos. Al terminar la semana 10 del embarazo, el embrión pasa a llamarse feto. En el segundo trimestre crece rápidamente, desarrolla el oído y los ciclos de sueño, y ella puede empezar a sentir sus movimientos. En el tercer trimestre siguen madurando el cerebro y los pulmones, acumula grasa y a menudo se coloca cabeza abajo. Pregúntale a qué citas quiere que la acompañes."},
    3:{title:"¿Hacia dónde mira el bebé?",text:"Un bebé con la cabeza hacia abajo puede mirar hacia la espalda de la madre (posición occipitoanterior) o hacia su abdomen (occipitoposterior). En la segunda posición puede haber dolor de espalda durante el parto. Si ella quiere ayuda, pregunten si puede cambiar de posición o recibir presión suave en las caderas. En la presentación de nalgas salen primero las nalgas o los pies. En la posición transversal el bebé está de lado. Hacia el final del embarazo, el equipo revisa la posición y explica las opciones de parto, incluida una posible cesárea."},
    4:{title:"Tres etapas, ritmos distintos",text:"Primero, el cuello uterino se adelgaza y se abre. La fase inicial puede durar horas. En EE. UU., se considera que la fase activa suele empezar hacia los 6 cm. El final de la dilatación, a veces llamado transición, puede ser intenso. En la segunda etapa, desde la dilatación completa de unos 10 cm hasta el nacimiento, el equipo la ayuda a decidir cuándo pujar. En la tercera etapa sale la placenta. No hay un ritmo fijo de centímetros por hora. Si el proceso se hace más lento, pregunten qué observa el equipo."},
    5:{title:"Qué muestran los trazados",text:"Los monitores externos registran la frecuencia cardíaca del bebé y cuándo empiezan y terminan las contracciones. La altura del pico no mide con precisión la fuerza de la contracción. La frecuencia de base suele ser de 110 a 160 latidos por minuto. Los aumentos breves se llaman aceleraciones y las bajadas, desaceleraciones. El equipo evalúa todo el trazado, incluido el momento de los cambios en relación con las contracciones. No tienes que interpretar el monitor. Si algo te preocupa, avisa de inmediato al personal de enfermería."},
    6:{title:"Cómo prepararse juntos",text:"Pregúntale a qué citas quiere que la acompañes, como la ecografía anatómica (a menudo entre las semanas 18 y 22), las visitas del tercer trimestre y la prueba de estreptococo del grupo B (en EE. UU., suele hacerse en la semana 36 o 37). Preparen dos preguntas. Si ella quiere, toma notas y pregunta qué significan en su caso la presión arterial, la altura uterina o la dilatación. Dale tiempo para hablar. Si te pide ayuda y hay tiempo, pregunta: ¿Qué opciones hay? ¿Es seguro esperar? Respeta su decisión. Nunca retrases la atención urgente."},
  },
  ht:{
    1:{title:"Ki jan tibebe a devlope",text:"Nan premye trimès la, sistèm nève a, kè a, bra yo, janm yo ak lòt ògàn kòmanse fòme. Nan fen 10yèm semèn gwosès la, yo rele anbriyon an fetis. Nan dezyèm trimès la, tibebe a grandi vit, li kòmanse tande, li gen lè li dòmi ak lè li reveye. Manman an ka kòmanse santi l bouje. Nan twazyèm trimès la, sèvo a ak poumon yo kontinye devlope, tibebe a pran plis grès epi souvan li vire tèt anba. Mande manman an nan ki randevou li vle w akonpaye l."},
    3:{title:"Nan ki sans tibebe a vire?",text:"Lè tèt tibebe a anba, figi l ka vire sou do manman an oswa sou vant li. Si figi l vire sou vant manman an, sa ka bay manman an doulè nan do pandan tranche. Si li vle èd, mande si li ka chanje pozisyon oswa si yon ti presyon sou ranch li ta ka soulaje l. Pafwa se dèyè tibebe a oswa pye l ki anba. Li ka kouche antravè tou. Nan fen gwosès la, ekip la verifye pozisyon tibebe a epi li esplike ki chwa ki genyen pou akouchman an, tankou posiblite pou fè yon sezaryèn."},
    4:{title:"Twa etap ki pa toujou mache menm vit",text:"Pou kòmanse, kòl matris la vin pi mens epi li louvri. Kòmansman tranche a ka dire plizyè èdtan. Ozetazini, yo jeneralman konsidere faz aktif la kòmanse lè kòl la louvri anviwon 6 cm. Dènye pati dilatasyon an, yo rele tranzisyon, ka rèd. Dezyèm etap la kòmanse lè kòl la louvri nèt, anviwon 10 cm, epi li fini lè tibebe a fèt. Ekip la ede l deside kilè pou l pouse. Nan twazyèm etap la, plasenta a soti. Pa gen yon kantite santimèt fiks kòl la dwe louvri chak èdtan. Si sa pran tan, mande ekip la sa y ap veye."},
    5:{title:"Sa liy sou ekran an montre",text:"Monitè ki sou vant lan montre batman kè tibebe a ak kilè kontraksyon yo kòmanse epi fini. Wotè liy lan pa montre avèk presizyon ki fòs kontraksyon yo genyen. Anjeneral, kè tibebe a bat ant 110 ak 160 fwa pa minit lè yo mezire ritm debaz la. Li ka bat pi vit pandan yon ti moman oswa li ka ralanti. Ekip la egzamine tout liy lan ansanm ak moman chanjman yo fèt parapò ak kontraksyon yo. Ou pa bezwen entèprete monitè a. Si yon bagay enkyete w, di enfimyè a sa tousuit."},
    6:{title:"Prepare nou ansanm",text:"Mande l nan ki randevou li ta renmen w ale avè l, tankou sonografi pou egzamine kò tibebe a (souvan ant 18 ak 22 semèn), vizit twazyèm trimès la ak tès pou strèptokòk gwoup B (Ozetazini, anjeneral nan 36yèm oswa 37yèm semèn nan). Prepare de kesyon. Si li vle, pran nòt epi mande sa tansyon li, wotè matris li oswa dilatasyon an vle di pou li. Ba li tan pou l pale. Si l mande w èd epi gen tan, mande: Ki chwa ki genyen? Èske nou ka tann san danje? Respekte desizyon l. Pa janm retade swen ijan."},
  },
  fr:{
    1:{title:"Le développement du bébé",text:"Au premier trimestre, le système nerveux, le cœur, les membres et d’autres organes commencent à se former. À la fin de la 10e semaine, comptée depuis les dernières règles, on parle de fœtus plutôt que d’embryon. Au deuxième trimestre, il grandit vite, son ouïe et ses cycles de sommeil se développent et elle peut commencer à le sentir bouger. Au troisième trimestre, le cerveau et les poumons continuent leur maturation. Le bébé prend de la graisse et se place souvent tête en bas. Demandez-lui à quelles consultations elle aimerait que vous l’accompagniez."},
    3:{title:"De quel côté regarde le bébé ?",text:"Quand le bébé a la tête en bas, son visage peut être tourné vers le dos de sa mère (position occipito-antérieure) ou vers son ventre (occipito-postérieure). Dans le second cas, elle peut avoir mal au dos pendant le travail. Si elle le souhaite, demandez si un changement de position ou une légère pression sur les hanches peut la soulager. En siège, les fesses ou les pieds se présentent en premier. En position transverse, le bébé est couché en travers. En fin de grossesse, l’équipe vérifie sa position et explique les possibilités d’accouchement, dont une éventuelle césarienne."},
    4:{title:"Trois étapes à des rythmes différents",text:"D’abord, le col s’efface et s’ouvre. Le début du travail peut durer des heures. Aux États-Unis, on situe généralement le début de la phase active vers 6 cm. La fin de la dilatation, parfois appelée transition, peut être intense. La deuxième étape va de la dilatation complète, vers 10 cm, à la naissance. L’équipe l’aide à déterminer quand pousser. La troisième étape est la délivrance du placenta. Il n’y a pas de nombre fixe de centimètres à gagner par heure. Si le rythme ralentit, demandez à l’équipe ce qu’elle surveille."},
    5:{title:"Ce que montrent les tracés",text:"Les capteurs externes enregistrent le rythme cardiaque du bébé ainsi que le début et la fin des contractions. La hauteur d’un pic ne mesure pas de façon fiable la force d’une contraction. Le rythme de base est habituellement de 110 à 160 battements par minute. Les hausses brèves sont des accélérations et les baisses, des ralentissements. L’équipe évalue l’ensemble du tracé et le moment des variations par rapport aux contractions. Vous n’avez pas à interpréter le moniteur. Si quelque chose vous inquiète, prévenez tout de suite le personnel infirmier."},
    6:{title:"Préparer la consultation ensemble",text:"Demandez-lui à quelles visites elle aimerait que vous l’accompagniez : échographie morphologique (souvent entre 18 et 22 semaines d’aménorrhée), consultations du troisième trimestre et dépistage du streptocoque du groupe B (aux États-Unis, en général à la 36e ou 37e semaine d’aménorrhée). Préparez deux questions. Si elle le souhaite, prenez des notes et demandez ce que signifient pour elle la tension artérielle, la hauteur utérine ou la dilatation. Laissez-lui le temps de parler. Si elle vous le demande et si le temps le permet, demandez : « Quelles sont les options ? Peut-on attendre sans risque ? » Respectez sa décision. Ne retardez jamais les soins urgents."},
  },
};

function DiscBox({text}){return <Reflection text={text}/>;}

function SecBody({lang,C}){
  const d=BODY_OVERVIEW[lang];
  const [open,setOpen]=useState(null);
  const cm={pink:C.pink,green:C.green,blue:C.blue,purple:C.purple,teal:C.teal};
  return <div>
    <div style={{background:C.accent+"0d",border:"1px solid "+C.accent+"28",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    <p className="mb-4 rounded-xl border-l-4 border-amber-600 bg-amber-50 p-4 font-semibold text-slate-900 dark:border-amber-300 dark:bg-amber-950/40 dark:text-slate-100">{d.warning}</p>
    {d.systems.map((s,i)=>{
      const clr=cm[s.color]; const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{s.name}</Disclosure>
        {isOpen&&<p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:"12px 0 0",paddingTop:12,borderTop:"1px solid "+clr+"20"}}>{s.desc}</p>}
      </div>;
    })}
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecCervix({lang,C}){
  const d=CERVIX[lang];
  const [open,setOpen]=useState(null);
  const cm={blue:C.blue,green:C.green,purple:C.purple,teal:C.teal};
  return <div>
    <div style={{background:C.teal+"0d",border:"1px solid "+C.teal+"25",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:16}}>
      {d.concepts.map((c,i)=>{
        const clr=cm[c.color]; const isOpen=open===i;
        return <div key={i} className="min-w-0 rounded-xl px-4" style={{flex:"1 1 180px",background:isOpen?clr+"18":C.card,border:"1px solid "+(isOpen?clr:C.border)}}>
          <Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>
            <span><span className="block" style={{color:clr}}>{c.term}</span>{c.number}</span>
          </Disclosure>
          {isOpen && <p className="pb-4" style={{color:C.muted}}>{c.explain}</p>}
        </div>;
      })}
    </div>
    <div style={{background:C.green+"0a",border:"1px solid "+C.green+"22",borderRadius:14,padding:18,marginBottom:14}}>
      <div style={{fontSize:13,color:C.green,fontFamily:"inherit",marginBottom:10}}><GuideText>WHAT THIS MEANS FOR YOU</GuideText></div>
      {d.partner_notes.map((n,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
        <div style={{width:4,height:4,borderRadius:"50%",background:C.green,flexShrink:0,marginTop:5}}/>
        <span style={{fontSize:16,color:C.muted,lineHeight:1.5}}>{n}</span>
      </div>)}
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

const searchCopy={
  en:["Search terms","No matching terms. Try a shorter word."],
  es:["Buscar términos","No hay coincidencias. Prueba con una palabra más corta."],
  ht:["Chèche tèm","Pa gen rezilta. Eseye yon mo ki pi kout."],
  fr:["Rechercher un terme","Aucun résultat. Essayez un mot plus court."],
};
const normalizeSearch = value => value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/œ/g,"oe");

function SecGlossary({lang,C}){
  const [search,setSearch]=useState("");
  const [label,empty]=searchCopy[lang];
  const query=normalizeSearch(search);
  const terms=GLOSSARY[lang];
  const filtered=query?terms.filter(t=>normalizeSearch(t.term).includes(query)||normalizeSearch(t.def).includes(query)):terms;
  return <div>
    <div style={{marginBottom:16}}>
      <input type="search" aria-label={label} value={search} onChange={e=>setSearch(e.target.value)} placeholder={label} style={{width:"100%",background:C.inputBg,border:"1px solid "+C.border,borderRadius:10,padding:"10px 14px",color:C.muted,fontSize:16,fontFamily:"inherit"}}/>
    </div>
    {!filtered.length && <p role="status">{empty}</p>}
    {filtered.map(item=><div key={item.term} style={{background:C.cardAlt,border:"1px solid "+C.border,borderRadius:12,padding:"12px 16px",marginBottom:9}}>
      <div style={{fontFamily:"inherit",fontSize:16,fontWeight:700,color:C.accent,marginBottom:4}}>{item.term}</div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.55,margin:0}}>{item.def}</p>
    </div>)}
  </div>;
}

export default function PartnerAnatomyGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }){
  const [lang,setLang]=useState(language);
  useEffect(() => setLang(language), [language]);
  const changeLanguage = (nextLanguage) => {
    setLang(nextLanguage);
    onLanguageChange(nextLanguage);
  };
  const [section,setSection]=useState(activeSection);
  useEffect(()=>setSection(activeSection),[activeSection]);
  const [dark,setDark]=usePartnerGuideTheme(darkMode,onToggleTheme);
  const C=dark ? palettes.dark : palettes.light;
  const navLabels=NAV[lang];
  useEffect(()=>onSectionLabelsChange?.(navLabels),[navLabels,onSectionLabelsChange]);
  const kpis=[
    {value:BODY_OVERVIEW[lang].systems.length,label:{en:"Anatomy topics",es:"Temas de anatomía",ht:"Sijè sou anatomi",fr:"Notions d’anatomie"}[lang]},
    {value:CERVIX[lang].concepts.length,label:{en:"Cervix concepts",es:"Conceptos sobre el cuello uterino",ht:"Nosyon sou kòl matris la",fr:"Notions sur le col de l’utérus"}[lang]},
    {value:GLOSSARY[lang].length,label:{en:"Terms defined",es:"Términos definidos",ht:"Tèm ki gen definisyon",fr:"Termes définis"}[lang]},
    {value:Object.keys(NAV).length,label:{en:"Languages",es:"Idiomas",ht:"Lang",fr:"Langues"}[lang]},
  ];
  const renderSection=()=>{
    if (section===0) return <SecBody lang={lang} C={C}/>;
    if (section===2) return <SecCervix lang={lang} C={C}/>;
    if (section===7) return <SecGlossary key={lang} lang={lang} C={C}/>;
    const reading=GENERIC[lang][section];
    return reading ? <Reading title={reading.title} text={reading.text}/> : null;
  };
  const chapter=<GuideReader key={section} guideId="partner-anatomy-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={"Pregnancy Anatomy Guide"} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
