import React, { useEffect, useId, useState } from "react";
import { postpartumHelp } from "./postpartumHelp";
import { ArrowLeft, ArrowRight, Baby, ChevronDown, ClipboardList, HeartHandshake, HeartPulse, House, MessageCircle, Milk, Moon, ShieldAlert, Sun } from "lucide-react";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["What Is Postpartum","Her Body Is Healing","Postpartum Mood","Protecting Her Sleep","Baby Care Basics","Supporting Breastfeeding","When to Get Help","Your Role Summary"],
  es:["Qué Es el Postparto","Su Cuerpo Está Sanando","Estado de Ánimo Postparto","Proteger Su Sueño","Básicos del Cuidado del Bebé","Apoyar la Lactancia","Cuándo Buscar Ayuda","Resumen de Tu Rol"],
  ht:["Kisa Apre Akouchman Ye","Kò Li Ap Geri","Emosyon Apre Akouchman","Pwoteje Dòmi Li","Baz Swen Bebe","Sipòte Alètman","Ki Lè Pou Chèche Èd","Rezime Wòl Ou"],
  fr:["Qu'est-ce que le Post-partum","Son Corps Guérit","Humeur Post-partum","Protéger Son Sommeil","Bases des Soins du Bébé","Soutenir l'Allaitement","Quand Chercher de l'Aide","Résumé de Votre Rôle"],
};

const HEALING = {
  en:{
    title:"Her Body Is Healing  -  What You Need to Know",
    intro:"Birth is a major physical event. Whether vaginal or cesarean, her body has done something extraordinary and needs significant time to recover. Understanding what she is going through helps you show up with appropriate support instead of unintentional pressure.",
    physical:[
      {item:"Bleeding (lochia) for 4-6 weeks",detail:"Normal postpartum bleeding. It should gradually lighten. If it becomes heavier or has large clots, call the provider."},
      {item:"Perineal soreness and swelling",detail:"Especially after vaginal birth. Ice packs, sitz baths, witch hazel pads, and the peri bottle are her friends. Keep them stocked."},
      {item:"C-section recovery",detail:"A cesarean is major abdominal surgery. No lifting over 10 lbs, no driving, incision care required. She needs even more physical help and time."},
      {item:"Breast engorgement and nipple pain",detail:"Whether breastfeeding or not, her milk comes in around day 3-5. This is uncomfortable. Offer cold compresses if not breastfeeding."},
      {item:"Night sweats and hormone shifts",detail:"Her hormones are crashing from pregnancy levels. Night sweats, hair loss (weeks 3-6), and mood swings are all normal physical responses."},
      {item:"Exhaustion unlike anything before",detail:"Interrupted sleep plus physical recovery plus feeding a newborn is uniquely depleting. This is not adjustable effort  -  it is physiological depletion."},
    ],
    your_job:["Keep the peri bottle filled and near the toilet","Stock the medicine basket: ibuprofen, Dermoplast, witch hazel pads, stool softeners","Help her position safely for breastfeeding  -  pillows, height, angle","Handle all heavy lifting, especially if c-section","Bring food and water to wherever she is","Do not expect her to host, explain herself, or be available to visitors"],
    discussion:"What surprised you most about her physical recovery? What have you done that helped? What do you wish you had known sooner?",
  },
  es:{
    title:"Su Cuerpo Está Sanando  -  Lo Que Necesitas Saber",
    intro:"El parto es un evento físico importante. Ya sea vaginal o por cesárea, su cuerpo ha hecho algo extraordinario y necesita tiempo significativo para recuperarse.",
    physical:[
      {item:"Sangrado (loquios) durante 4-6 semanas",detail:"Sangrado postparto normal. Debe aligerarse gradualmente. Si se vuelve más abundante, llama al proveedor."},
      {item:"Dolor e hinchazón perineal",detail:"Especialmente después del parto vaginal. Bolsas de hielo, baños de asiento, almohadillas de hamamelis son sus amigas."},
      {item:"Recuperación de cesárea",detail:"Una cesárea es cirugía abdominal mayor. No levantar más de 4-5 kg, sin conducir, cuidado de la incisión requerido."},
      {item:"Congestión mamaria y dolor en los pezones",detail:"Ya sea que amamante o no, la leche llega alrededor del día 3-5. Ofrece compresas frías si no amamanta."},
      {item:"Sudores nocturnos y cambios hormonales",detail:"Sus hormonas están cayendo desde los niveles del embarazo. Los sudores nocturnos, la caída del cabello y los cambios de humor son respuestas físicas normales."},
      {item:"Agotamiento como nunca antes",detail:"El sueño interrumpido más la recuperación física más alimentar a un recién nacido es uniquamente agotador."},
    ],
    your_job:["Mantén el frasco perineobottle lleno cerca del inodoro","Abastece la canasta de medicamentos: ibuprofeno, almohadillas de hamamelis, ablandadores de heces","Ayúdala a posicionarse de forma segura para amamantar","Maneja todo el levantamiento pesado","Lleva comida y agua a donde sea que esté","No esperes que reciba visitas o esté disponible"],
    discussion:"¿Qué te sorprendió más de su recuperación física? ¿Qué has hecho que ayudó? ¿Qué desearías haber sabido antes?",
  },
  ht:{
    title:"Kò Li Ap Geri  -  Kisa Ou Bezwen Konnen",
    intro:"Akouchman se yon gwo evènman fizik. Kit se vajinal oswa sezaryèn, kò li fè yon bagay ekstraòdinè epi bezwen tan enpòtan pou rekiperasyon.",
    physical:[
      {item:"Senyen (lokya) pou 4-6 semèn",detail:"Senyen nòmal apre akouchman. Ta dwe klesi gradyèlman. Si li vin pi lou, rele pwofesyonèl la."},
      {item:"Doulè ak anfle perineal",detail:"Espesyalman apre akouchman vajinal. Sak glas, sen beny, konprès hamamelis se zanmi li yo."},
      {item:"Rekiperasyon sezaryèn",detail:"Yon sezaryèn se yon gwo chiriji abdominal. Pa leve plis pase 4-5 kg, pa kondui, swen ensizyon obligatwa."},
      {item:"Konjesyon tete ak doulè pwent tete",detail:"Kit li bay tete oswa non, lèt li vin alantou jou 3-5. Sa inkonfortab."},
      {item:"Swe lannuit ak chanjman òmònal",detail:"Òmòn li ap tonbe soti nan nivo gwosès. Swe lannuit, pèt cheve, ak chanjman emosyon tout repons fizik nòmal."},
      {item:"Fatig tankou anyen anvan",detail:"Dòmi entewonpu anplis rekiperasyon fizik anplis nouri yon tibebe nouvo se inikman epwizan."},
    ],
    your_job:["Kenbe boutèy peri plen pre twalèt la","Estoke kòrbèy medikaman: ibipwofèn, konprès hamamelis, ramolisman selabou","Ede li pozisyone san danje pou bay tete","Jere tout travay lou","Pote manje ak dlo kote li ye","Pa tann li resevwa vizitè oswa disponib"],
    discussion:"Ki sa ki pi sipriz ou sou rekiperasyon fizik li? Kisa ou fè ki te ede? Kisa ou ta vle te konnen pi bonè?",
  },
  fr:{
    title:"Son Corps Guérit  -  Ce que Vous Devez Savoir",
    intro:"L'accouchement est un événement physique majeur. Qu'il soit vaginal ou par césarienne, son corps a fait quelque chose d'extraordinaire et a besoin de temps significatif pour récupérer.",
    physical:[
      {item:"Saignements (lochies) pendant 4-6 semaines",detail:"Saignements post-partum normaux. Ils devraient s'alléger progressivement. S'ils deviennent plus abondants, appelez le prestataire."},
      {item:"Douleur et gonflement périnéal",detail:"Surtout après un accouchement vaginal. Poches de glace, bains de siège, coussinets à l'hamamélis sont ses amis."},
      {item:"Récupération de la césarienne",detail:"Une césarienne est une chirurgie abdominale majeure. Pas de soulèvement de plus de 4-5 kg, pas de conduite, soins de l'incision requis."},
      {item:"Engorgement mammaire et douleur aux mamelons",detail:"Que vous allaitiez ou non, le lait arrive vers le jour 3-5."},
      {item:"Sueurs nocturnes et changements hormonaux",detail:"Ses hormones chutent des niveaux de grossesse. Les sueurs nocturnes, la perte de cheveux et les sautes d'humeur sont des réponses physiques normales."},
      {item:"Épuisement comme jamais auparavant",detail:"Sommeil interrompu plus récupération physique plus allaitement d'un nouveau-né est singulièrement épuisant."},
    ],
    your_job:["Gardez la bouteille péri remplie près des toilettes","Constituez le panier de médicaments: ibuprofène, coussinets à l'hamamélis, ramollisseurs de selles","Aidez-la à se positionner en sécurité pour allaiter","Gérez tout levage lourd","Apportez nourriture et eau où qu'elle soit","Ne vous attendez pas à ce qu'elle reçoive des visiteurs ou soit disponible"],
    discussion:"Qu'est-ce qui vous a le plus surpris dans sa récupération physique? Qu'avez-vous fait qui a aidé? Qu'auriez-vous voulu savoir plus tôt?",
  },
};

const MOOD = {
  en:{
    title:"Postpartum Mood: What Is Normal and What Is Not",
    intro:"Up to 80% of new mothers experience some form of postpartum mood change. Knowing the difference between baby blues, postpartum depression, and postpartum anxiety helps you respond appropriately  -  and potentially save her life.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Crying, sadness, irritability, emotional sensitivity in the first 2 weeks after birth.",why:"Caused by the dramatic hormonal drop after delivery. Estrogen and progesterone crash from pregnancy levels in 24-48 hours.",normal:true,action:"Listen. Do not fix. Ensure rest and nutrition. If it persists past 2 weeks, contact her provider."},
      {name:"Postpartum Depression",color:"purple",what:"Persistent sadness, inability to bond with baby, feeling like a bad mother, hopelessness, withdrawing from family, difficulty functioning  -  lasting more than 2 weeks.",why:"A clinical condition, not a character failure. Hormonal, genetic, and situational factors combine. Affects 1 in 5 new mothers.",normal:false,action:"Do not wait. Contact her OB or midwife immediately. Offer to make the call or go to the appointment with her. This is medical, not a sign of weakness."},
      {name:"Postpartum Anxiety",color:"orange",what:"Relentless worry, racing thoughts, inability to sleep even when the baby sleeps, physical symptoms like heart racing or trouble breathing, intrusive thoughts.",why:"Often underdiagnosed. Can occur without depression. Very treatable.",normal:false,action:"Take it seriously. Help her describe her symptoms to her provider. Do not minimize or reassure away  -  she needs professional evaluation."},
      {name:"Postpartum Psychosis",color:"red",what:"Hallucinations, delusions, confusion, rapid mood swings, paranoia. Rare but serious.",why:"Medical emergency. Requires immediate psychiatric care.",normal:false},
    ],
    your_signs:["She seems to not connect with the baby","She cries most of the day and it is not improving","She says she made a mistake having this baby","She seems afraid of being alone with the baby"],
    discussion:"Do you know the warning signs for postpartum depression? Has she told you how she is feeling emotionally? What would you do if you noticed the signs?",
  },
  es:{
    title:"Estado de Ánimo Postparto: Qué Es Normal y Qué No",
    intro:"Hasta el 80% de las nuevas madres experimentan algún cambio de humor postparto. Conocer la diferencia entre el baby blues, la depresión postparto y la ansiedad postparto te ayuda a responder apropiadamente.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Llanto, tristeza, irritabilidad, sensibilidad emocional en las primeras 2 semanas después del parto.",why:"Causado por la dramática caída hormonal después del parto.",normal:true,action:"Escucha. No trates de arreglar. Asegura descanso y nutrición. Si persiste más de 2 semanas, contacta a su proveedor."},
      {name:"Depresión Postparto",color:"purple",what:"Tristeza persistente, incapacidad para conectar con el bebé, sintiéndose mala madre, desesperanza  -  durando más de 2 semanas.",why:"Una condición clínica, no una falla de carácter. Afecta a 1 de cada 5 nuevas madres.",normal:false,action:"No esperes. Contacta a su OB o partera inmediatamente. Esto es médico, no una señal de debilidad."},
      {name:"Ansiedad Postparto",color:"orange",what:"Preocupación incesante, pensamientos acelerados, incapacidad para dormir incluso cuando el bebé duerme, síntomas físicos.",why:"A menudo subdiagnosticado. Muy tratable.",normal:false,action:"Tómalo en serio. Ayúdala a describir sus síntomas a su proveedor."},
      {name:"Psicosis Postparto",color:"red",what:"Alucinaciones, delirios, confusión, cambios de humor rápidos. Raro pero grave.",why:"Emergencia médica. Requiere atención psiquiátrica inmediata.",normal:false},
    ],
    your_signs:["Parece no conectar con el bebé","Llora la mayor parte del día y no mejora","Dice que cometió un error al tener este bebé","Parece tener miedo de estar sola con el bebé"],
    discussion:"¿Conoces las señales de advertencia para la depresión postparto? ¿Te ha dicho cómo se siente emocionalmente? ¿Qué harías si notaras las señales?",
  },
  ht:{
    title:"Emosyon Apre Akouchman: Kisa Ki Nòmal ak Kisa Ki Pa Nòmal",
    intro:"Jiska 80% nan nouvo manman yo eksperyanse yon fòm chanjman emosyon apre akouchman. Konnen diferans ant baby blues, depresyon apre akouchman, ak enkyetid apre akouchman ede ou reponn apropriyeman.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Kriye, tristès, iritabilite, sansibilite emosyonèl nan premye 2 semèn apre akouchman.",why:"Koze pa tonbe dramatik òmònal apre akouchman.",normal:true,action:"Koute. Pa eseye regle. Asire repo ak nitrisyon. Si li pèsiste pi lwen pase 2 semèn, kontakte pwofesyonèl li."},
      {name:"Depresyon Apre Akouchman",color:"purple",what:"Tristès pèsistan, enkapsite pou konekte ak bebe a, santi move manman, dezespwa  -  plis pase 2 semèn.",why:"Yon kondisyon klinik, pa yon echèk karaktè. Afekte 1 nan 5 nouvo manman.",normal:false,action:"Pa tann. Kontakte OB li oswa fanmsaj imedyatman. Sa medikal, pa yon siy feblès."},
      {name:"Enkyetid Apre Akouchman",color:"orange",what:"Enkyetid san rete, panse rapid, enkapsite pou dòmi menm lè bebe a dòmi.",why:"Souvan pa dyagnostike. Trè treyatab.",normal:false,action:"Pran li seryèzman. Ede li dekri sentòm li bay pwofesyonèl li."},
      {name:"Psikoz Apre Akouchman",color:"red",what:"Alisimeyasyon, delèz, konfizyon, chanjman emosyon rapid. Ra men grav.",why:"Ijans medikal. Mande swen sikyatrik imedya.",normal:false},
    ],
    your_signs:["Li parèt pa konekte ak bebe a","Li kriye pifò jounen a epi li pa amelyore","Li di li fè yon erè pou yo gen bebe sa a","Li parèt pè pou yo sèl avèk bebe a"],
    discussion:"Eske ou konnen siy avètisman pou depresyon apre akouchman? Eske li te di ou kijan li santi li emosyonèlman? Kisa ou ta fè si ou te remake siy yo?",
  },
  fr:{
    title:"Humeur Post-partum: Ce qui Est Normal et Ce qui Ne l'Est Pas",
    intro:"Jusqu'à 80% des nouvelles mères connaissent une forme de changement d'humeur post-partum. Connaître la différence entre le baby blues, la dépression post-partum et l'anxiété post-partum vous aide à répondre de manière appropriée.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Pleurs, tristesse, irritabilité, sensibilité émotionnelle dans les 2 premières semaines après la naissance.",why:"Causé par la chute hormonale dramatique après l'accouchement.",normal:true,action:"Écoutez. Ne cherchez pas à corriger. Assurez le repos et la nutrition. Si cela persiste au-delà de 2 semaines, contactez son prestataire."},
      {name:"Dépression Post-partum",color:"purple",what:"Tristesse persistante, incapacité à créer des liens avec le bébé, sentiment d'être une mauvaise mère, désespoir  -  durant plus de 2 semaines.",why:"Une condition clinique, pas un échec de caractère. Affecte 1 femme sur 5.",normal:false,action:"N'attendez pas. Contactez immédiatement son OB ou sa sage-femme. C'est médical, pas un signe de faiblesse."},
      {name:"Anxiété Post-partum",color:"orange",what:"Inquiétude incessante, pensées qui s'emballent, incapacité à dormir même quand le bébé dort.",why:"Souvent sous-diagnostiquée. Très traitable.",normal:false,action:"Prenez cela au sérieux. Aidez-la à décrire ses symptômes à son prestataire."},
      {name:"Psychose Post-partum",color:"red",what:"Hallucinations, délires, confusion, sautes d'humeur rapides. Rare mais grave.",why:"Urgence médicale. Nécessite des soins psychiatriques immédiats.",normal:false},
    ],
    your_signs:["Elle semble ne pas se connecter avec le bébé","Elle pleure la plupart du temps et ça ne s'améliore pas","Elle dit qu'elle a fait une erreur d'avoir ce bébé","Elle semble avoir peur d'être seule avec le bébé"],
    discussion:"Connaissez-vous les signes d'alerte de la dépression post-partum? Vous a-t-elle dit comment elle se sent émotionnellement? Que feriez-vous si vous remarquiez les signes?",
  },
};

const SLEEP = {
  en:{title:"Protecting Her Sleep",
    intro:"Sleep deprivation is one of the most dangerous and underestimated factors in postpartum health. It amplifies postpartum depression, impairs judgment, and makes everything harder. Protecting her sleep is not a luxury. It is medical support.",
    rules:[
      {rule:"Take the first night shift",detail:"From birth to 3-4 AM, you are on duty. She sleeps. She feeds if breastfeeding but you bring the baby and return the baby. This is the shift that costs you the most and gives her the most."},
      {rule:"Never wake her to tell her the baby is awake",detail:"If you can handle it, handle it. Wake her only if you genuinely cannot soothe the baby or if it is a feeding window."},
      {rule:"Build a feeding station",detail:"Stock one spot in the house with everything needed for a feeding session so she does not have to search at 3 AM. Water, snacks, phone charger, burp cloth, extra wipes."},
      {rule:"Protect nap windows",detail:"When the baby naps, that is her nap window. Guard it. Silence the phone. Manage visitors. Do not ask questions."},
      {rule:"Take a full night weekly",detail:"Once per week, take the full night. She sleeps from when the baby goes down until morning. You handle everything. This is recovery, not a favor."},
    ],
    discussion:"How are you currently splitting overnight duties? What shift are you taking? What would change if you took the first shift every night for two weeks?",
  },
  es:{title:"Proteger Su Sueño",
    intro:"La privación del sueño es uno de los factores más peligrosos y subestimados en la salud postparto. Amplifica la depresión postparto, deteriora el juicio y hace todo más difícil. Proteger su sueño no es un lujo. Es apoyo médico.",
    rules:[
      {rule:"Toma el primer turno de noche",detail:"Desde el nacimiento hasta las 3-4 AM, tú estás de guardia. Ella duerme. Ella amamanta si lo hace pero tú traes al bebé y lo devuelves."},
      {rule:"Nunca la despiertes para decirle que el bebé está despierto",detail:"Si puedes manejarlo, manéjalo. Despiértala solo si genuinamente no puedes calmar al bebé."},
      {rule:"Construye una estación de alimentación",detail:"Abastece un lugar con todo lo necesario para una sesión de alimentación."},
      {rule:"Protege las ventanas de siesta",detail:"Cuando el bebé duerme la siesta, eso es la ventana de siesta de ella. Cuídala."},
      {rule:"Toma una noche completa semanalmente",detail:"Una vez por semana, toma la noche completa. Esto es recuperación, no un favor."},
    ],
    discussion:"¿Cómo estás dividiendo actualmente los deberes nocturnos? ¿Qué turno estás tomando? ¿Qué cambiaría si tomaras el primer turno cada noche durante dos semanas?",
  },
  ht:{title:"Pwoteje Dòmi Li",
    intro:"Privasyasyon dòmi se youn nan faktè ki pi danjere ak sou-estime nan sante apre akouchman. Li amplifye depresyon apre akouchman, diminye jijman, epi rann tout bagay pi difisil. Pwoteje dòmi li pa yon lukse. Se sipò medikal.",
    rules:[
      {rule:"Pran premye travay lannuit",detail:"Soti nan akouchman jiska 3-4 AM, ou an sèvis. Li dòmi. Li bay tete si li fè sa men ou pote bebe a epi retounen bebe a."},
      {rule:"Janm reveye li pou di li bebe a reveye",detail:"Si ou ka jere li, jere li. Reveye li sèlman si ou reyèlman pa ka kalme bebe a."},
      {rule:"Konstwi yon estasyon manje",detail:"Estoke yon kote kay ak tout sa ki nesesè pou yon sesyon manje."},
      {rule:"Pwoteje fenèt siyès",detail:"Lè bebe a pran siyès, se fenèt siyès pa li. Pwoteje li."},
      {rule:"Pran yon lannuit konplè chak semèn",detail:"Yon fwa pa semèn, pran lannuit konplè a. Sa a se rekiperasyon, pa yon favè."},
    ],
    discussion:"Kòman ou ap divize kouti lannuit kounye a? Ki travay ou pran? Kisa ki ta chanje si ou te pran premye travay chak lannuit pou de semèn?",
  },
  fr:{title:"Protéger Son Sommeil",
    intro:"La privation de sommeil est l'un des facteurs les plus dangereux et sous-estimés dans la santé post-partum. Elle amplifie la dépression post-partum, altère le jugement et rend tout plus difficile. Protéger son sommeil n'est pas un luxe. C'est un soutien médical.",
    rules:[
      {rule:"Prenez le premier quart de nuit",detail:"De la naissance jusqu'à 3-4h du matin, vous êtes de garde. Elle dort. Elle allaite si elle le fait mais vous amenez le bébé et le ramportez."},
      {rule:"Ne la réveillez jamais pour lui dire que le bébé est réveillé",detail:"Si vous pouvez le gérer, gérez-le. Réveillez-la seulement si vous ne pouvez vraiment pas calmer le bébé."},
      {rule:"Construisez une station d'alimentation",detail:"Stockez un endroit avec tout ce qui est nécessaire pour une session d'alimentation."},
      {rule:"Protégez les fenêtres de sieste",detail:"Quand le bébé fait la sieste, c'est sa fenêtre de sieste. Protégez-la."},
      {rule:"Prenez une nuit complète par semaine",detail:"Une fois par semaine, prenez la nuit complète. C'est de la récupération, pas une faveur."},
    ],
    discussion:"Comment divisez-vous actuellement les tâches nocturnes? Quel quart prenez-vous? Qu'est-ce qui changerait si vous preniez le premier quart chaque nuit pendant deux semaines?",
  },
};

const GENERIC = {
  en:{
    0:{title:"What Is Postpartum?",text:"The postpartum period is the first 12 weeks after birth  -  sometimes called the fourth trimester. Her body is healing, her hormones are resetting, she is learning to feed a newborn, and her identity is shifting. This is the most vulnerable period in new parenthood. Your presence, your effort, and your willingness to do things without being asked are the most important factors in how this period goes for your whole family."},
    4:{title:"Baby Care Basics",text:"Learn to diaper, swaddle, soothe, and put down to sleep. These are learnable skills. Do not wait for her to teach you. Watch videos. Ask the pediatric nurse. When you can do these things independently, she gets actual rest. If you need her to supervise you with the baby, she cannot rest. Own at least one full care routine completely."},
    5:{title:"Supporting Breastfeeding",text:"Breastfeeding is hard. It is a skill that takes weeks to establish and can involve pain, supply anxiety, latch issues, and massive time investment. Your job is not to suggest formula when it gets hard. Your job is to make breastfeeding easier by handling everything else, bringing the baby to her and taking the baby back, making sure she has water and food at every feeding, and asking what she needs without directing her choices."},
    7:{title:"Your Role Summary",text:"In the postpartum period your job is physical, not emotional performance. Do the laundry. Cook the food. Take the night shift. Call the pediatrician. Manage the visitors. You do not need to be the perfect emotional support person every moment. You need to reduce the load so her body and mind can recover. The most loving thing you can do in the fourth trimester is reduce the number of decisions she has to make."},
  },
  es:{
    0:{title:"¿Qué Es el Postparto?",text:"El período postparto son las primeras 12 semanas después del parto. Su cuerpo está sanando, sus hormonas se están reiniciando, está aprendiendo a alimentar a un recién nacido y su identidad está cambiando. Tu presencia y tu disposición a hacer las cosas sin que te lo pidan son los factores más importantes."},
    4:{title:"Básicos del Cuidado del Bebé",text:"Aprende a cambiar pañales, envolver, calmar y acostar al bebé. Estas son habilidades que se pueden aprender. No esperes a que ella te enseñe. Si puedes hacer estas cosas de forma independiente, ella puede descansar."},
    5:{title:"Apoyar la Lactancia",text:"La lactancia es difícil. Tu trabajo no es sugerir fórmula cuando se pone difícil. Tu trabajo es hacer que la lactancia sea más fácil manejando todo lo demás y asegurándote de que tenga agua y comida en cada toma."},
    7:{title:"Resumen de Tu Rol",text:"En el período postparto tu trabajo es físico. Haz la ropa. Cocina la comida. Toma el turno de noche. Lo más amoroso que puedes hacer en el cuarto trimestre es reducir el número de decisiones que ella tiene que tomar."},
  },
  ht:{
    0:{title:"Kisa Apre Akouchman Ye?",text:"Peryòd apre akouchman an se premye 12 semèn apre akouchman. Kò li ap geri, òmòn li ap rekonfigire, li ap aprann nouri yon tibebe nouvo, epi idantite li ap chanje. Prezans ou ak volonte ou pou fè bagay san yo mande ou se faktè ki pi enpòtan."},
    4:{title:"Baz Swen Bebe",text:"Aprann chanje kouchèt, vlope, kalme, ak kouche bebe a. Sa yo se konpetans ki ka aprann. Pa tann li anseye ou. Si ou ka fè bagay sa yo endepandamman, li ka reyèlman repoze."},
    5:{title:"Sipòte Alètman",text:"Bay tete difisil. Travay ou se pa sijere bibwon lè sa vin difisil. Travay ou se fè bay tete pi fasil lè ou jere tout lòt bagay epi asire li gen dlo ak manje nan chak manje."},
    7:{title:"Rezime Wòl Ou",text:"Nan peryòd apre akouchman an, travay ou fizik. Fè lesiv. Kwit manje. Pran travay lannuit. Pi bagay ki renmen ou ka fè nan katriyèm trimès la se diminye kantite desizyon li dwe pran."},
  },
  fr:{
    0:{title:"Qu'est-ce que le Post-partum?",text:"La période post-partum correspond aux 12 premières semaines après la naissance. Son corps guérit, ses hormones se réinitialisent, elle apprend à nourrir un nouveau-né et son identité change. Votre présence et votre volonté de faire les choses sans qu'on vous le demande sont les facteurs les plus importants."},
    4:{title:"Bases des Soins du Bébé",text:"Apprenez à changer les couches, emmailloter, calmer et coucher le bébé. Ce sont des compétences qui s'apprennent. N'attendez pas qu'elle vous enseigne. Si vous pouvez faire ces choses de manière indépendante, elle peut vraiment se reposer."},
    5:{title:"Soutenir l'Allaitement",text:"L'allaitement est difficile. Votre travail n'est pas de suggérer le biberon quand c'est difficile. Votre travail est de faciliter l'allaitement en gérant tout le reste et en vous assurant qu'elle a de l'eau et de la nourriture à chaque tétée."},
    7:{title:"Résumé de Votre Rôle",text:"Pendant la période post-partum, votre travail est physique. Faites la lessive. Cuisinez. Prenez le quart de nuit. La chose la plus aimante que vous puissiez faire pendant le quatrième trimestre est de réduire le nombre de décisions qu'elle doit prendre."},
  },
};

const LABEL = {
  en: {title:"Postpartum Recovery Guide",language:"Select language",section:"Section",light:"Light mode",dark:"Dark mode",job:"Your specific job list",reflect:"Reflect together",normal:"Normal",help:"Seek help",what:"What it looks like",why:"Why it happens",action:"Your action",figures:"Background figures"},
  es: {title:"Guía de recuperación posparto",language:"Seleccionar idioma",section:"Sección",light:"Modo claro",dark:"Modo oscuro",job:"Tus tareas concretas",reflect:"Reflexionen juntos",normal:"Normal",help:"Busca ayuda",what:"Cómo se presenta",why:"Por qué ocurre",action:"Qué puedes hacer",figures:"Cifras de contexto"},
  fr: {title:"Guide de récupération post-partum",language:"Choisir la langue",section:"Section",light:"Mode clair",dark:"Mode sombre",job:"Vos tâches concrètes",reflect:"Réfléchissez ensemble",normal:"Normal",help:"Demandez de l’aide",what:"Comment cela se manifeste",why:"Pourquoi cela arrive",action:"Votre rôle",figures:"Chiffres de contexte"},
  ht: {title:"Gid pou rekiperasyon apre akouchman",language:"Chwazi lang",section:"Seksyon",light:"Mòd klè",dark:"Mòd fonse",job:"Travay ou ka fè",reflect:"Reflechi ansanm",normal:"Nòmal",help:"Chèche èd",what:"Ki jan sa parèt",why:"Poukisa sa rive",action:"Sa ou ka fè",figures:"Chif pou bay kontèks"},
};
const sectionIcons=[House,HeartPulse,MessageCircle,Moon,Baby,Milk,ShieldAlert,HeartHandshake];
const panel="mb-20 min-w-0 space-y-5 rounded-3xl border border-slate-200 bg-white p-4 leading-relaxed text-slate-900 sm:p-6 lg:mb-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";
const ring="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300";
const button="min-h-11 max-w-full scroll-mb-64 rounded-xl border border-slate-300 bg-white px-3 py-2 font-semibold dark:border-slate-600 dark:bg-slate-800 "+ring;
const warning="space-y-2 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:bg-amber-950/30";

function Heading({icon:Icon,children}) {
  return <h4 className="flex items-start gap-2 font-bold"><Icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0"/>{children}</h4>;
}
function List({items}) {
  return <ul className="max-w-prose list-disc space-y-2 pl-6">{items.map(text=><li key={text}>{text}</li>)}</ul>;
}
function Pairs({items, field}) {
  return <dl className="max-w-prose divide-y divide-slate-200 dark:divide-slate-700">{items.map(row=><div key={row[field]} className="space-y-1 py-3"><dt className="font-bold">{row[field]}</dt><dd>{row.detail}</dd></div>)}</dl>;
}
function HelpSteps({copy,otherSigns}) {
  return <div data-help-steps="" className="space-y-4">
    <aside className={warning}><Heading icon={ShieldAlert}>{copy.urgent}</Heading>
      <List items={copy.signs}/><p className="max-w-prose">{copy.now}</p>
      <p className="max-w-prose font-bold">{copy.danger}</p>
    </aside>
    <section className="space-y-2"><Heading icon={HeartHandshake}>{copy.prompt}</Heading>
      <p className="max-w-prose">{copy.rest}</p>{otherSigns && <List items={otherSigns}/>}
    </section>
    <p className="max-w-prose">{copy.support}</p>
  </div>;
}
function Mood({d,ui,copy}) {
  const [open,setOpen]=useState(null);
  const id=useId();
  return <>
    <HelpSteps copy={copy} otherSigns={d.your_signs}/>
    <div className="space-y-2">{d.types.map((t,i)=>{
      const expanded=open===i, urgent=t.color==="red", part=id+"-"+i;
      return <section key={i} className="rounded-xl border border-slate-200 dark:border-slate-700">
        <h4><button type="button" aria-expanded={expanded} aria-controls={part} onClick={()=>setOpen(expanded?null:i)} className={"flex min-h-12 w-full scroll-mb-64 flex-wrap items-center gap-x-2 gap-y-1 rounded-xl px-3 py-3 text-left "+ring}>
          <span className="mr-auto font-bold">{t.name}</span><span className="text-sm text-slate-600 dark:text-slate-300">{urgent?copy.urgent:t.normal?ui.normal:ui.help}</span><ChevronDown aria-hidden="true" className={"h-4 w-4 shrink-0 "+(expanded?"rotate-180":"")}/>
        </button></h4>
        <div id={part} hidden={!expanded} className="px-4 pb-3"><dl className="max-w-prose space-y-3">{[[ui.what,t.what],[ui.why,t.why],...(!urgent?[[ui.action,t.action]]:[])].map(([label,value])=><div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}</dl></div>
        {urgent&&<div className={warning}><Heading icon={ShieldAlert}>{ui.action}</Heading><p className="max-w-prose">{copy.psychosis} {copy.danger}</p></div>}
      </section>;
    })}</div>
  </>;
}
// Keep the approved sentences in order; short chapters need only a paragraph break.
function splitReading(text) {
  const stops=Array.from(text.matchAll(/[.!?] (?=[A-ZÀ-Þ])/g),m=>m.index+1);
  if(stops.length<2)return [text];
  const cut=stops.reduce((a,b)=>Math.abs(a-text.length/2)<Math.abs(b-text.length/2)?a:b);
  return [text.slice(0,cut),text.slice(cut).trimStart()];
}
export default function PartnerPostpartumGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }) {
  const [lang,setLang]=useState(language);
  useEffect(() => setLang(language), [language]);
  const changeLanguage=e=>{setLang(e.target.value);onLanguageChange(e.target.value)};
  const [section,setSection]=useState(activeSection);
  useEffect(()=>setSection(activeSection),[activeSection]);
  const [dark,setDark]=usePartnerGuideTheme(darkMode,onToggleTheme);
  const ui=LABEL[lang], navLabels=NAV[lang], g=GENERIC[lang];
  useEffect(()=>onSectionLabelsChange?.(navLabels),[onSectionLabelsChange,navLabels]);
  const kpis=[
    {value:({en:"12 weeks",es:"12 semanas",fr:"12 semaines",ht:"12 semèn"})[lang],label:lang==="en"?"THE FOURTH TRIMESTER":lang==="es"?"EL CUARTO TRIMESTRE":lang==="ht"?"KATRIYÈM TRIMÈS":"LE QUATRIÈME TRIMESTRE"},
    {value:({en:"1 in 5",es:"1 de cada 5",fr:"1 sur 5",ht:"1 sou 5"})[lang],label:lang==="en"?"MOTHERS GET PPD":lang==="es"?"MADRES TIENEN DPP":lang==="ht"?"MANMAN GEN DEPRESYON":"MÈRES ONT DPP"},
    {value:"#1",label:lang==="en"?"JOB: PROTECT HER SLEEP":lang==="es"?"TRABAJO: PROTEGER SU SUEÑO":lang==="ht"?"TRAVAY: PWOTEJE DÒMI LI":"TRAVAIL: PROTÉGER SON SOMMEIL"},
    {value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES"},
  ];

  const d=({1:HEALING,2:MOOD,3:SLEEP})[section]?.[lang];
  const Icon=sectionIcons[section],ThemeIcon=dark?Sun:Moon;
  const helpTitle=lang==="en"?"When to Get Help":lang==="es"?"Cuándo Buscar Ayuda":lang==="ht"?"Ki Lè Pou Chèche Èd":"Quand Chercher de l'Aide";
  const copy=postpartumHelp[lang];
  const chapter=<article key={section} lang={lang} data-postpartum-section={section} data-no-translate="true" className={panel}>
    <header className="flex items-start gap-3"><span className={"rounded-xl p-2.5 "+(section===6?"bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200":"bg-cyan-50 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200")}><Icon aria-hidden="true" className="h-5 w-5"/></span><h3 className="self-center text-2xl font-bold leading-tight">{section===6?helpTitle:d?.title||g[section].title}</h3></header>
    {d && <p className="max-w-prose">{d.intro}</p>}
    {g[section] && <div className="max-w-prose space-y-3">{splitReading(g[section].text).map(text=><p key={text}>{text}</p>)}</div>}
    {section===1 && <><Pairs items={d.physical} field="item"/><section className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700"><Heading icon={ClipboardList}>{ui.job}</Heading><List items={d.your_job}/></section></>}
    {section===2 && <Mood d={d} ui={ui} copy={copy}/>}
    {section===3 && <Pairs items={d.rules} field="rule"/>}
    {section===6 && <HelpSteps copy={copy}/>}
    {d && <section className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700"><Heading icon={MessageCircle}>{ui.reflect}</Heading><p className="max-w-prose">{d.discussion}</p></section>}
    <details className="border-t border-slate-200 dark:border-slate-700"><summary className={"min-h-12 scroll-mb-64 cursor-pointer py-3 font-semibold "+ring}>{ui.figures}</summary>
      <dl className="space-y-1">{kpis.map(k=><div key={k.label} className="flex flex-wrap items-baseline gap-2"><dt className="text-sm">{k.label}</dt><dd className="font-bold">{k.value}</dd></div>)}</dl>
    </details>
  </article>;
  if (embedded) return chapter;
  return <div data-theme={dark?"dark":"light"} lang={lang} data-no-translate="true" className="min-h-screen bg-slate-50 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100"><div className="mx-auto max-w-4xl space-y-4">
    <header className="space-y-3"><p>Dieudonne Partner Hub</p><h1 className="text-3xl font-bold">{ui.title}</h1><div className="flex flex-wrap gap-2">
    <button className={button} type="button" onClick={()=>setDark(!dark)}><ThemeIcon aria-hidden="true" className="mr-2 inline h-4 w-4"/>{dark?ui.light:ui.dark}</button>
    <select className={button} value={lang} aria-label={ui.language} onChange={changeLanguage}>{Object.entries({en:"English",es:"Español",fr:"Français",ht:"Kreyòl"}).map(([code,label])=><option key={code} value={code}>{label}</option>)}</select>
    <select className={button} value={section} aria-label={ui.section} onChange={e=>setSection(Number(e.target.value))}>{navLabels.map((label,i)=><option key={i} value={i}>{i+1}/8 · {label}</option>)}</select></div></header>
    {chapter}<nav aria-label={ui.section} className="flex flex-wrap justify-between gap-2">{section>0&&<button type="button" className={button} onClick={()=>setSection(section-1)}><ArrowLeft aria-hidden="true" className="mr-1 inline h-4 w-4"/>{navLabels[section-1]}</button>}{section<7&&<button type="button" className={button+" ml-auto"} onClick={()=>setSection(section+1)}>{navLabels[section+1]}<ArrowRight aria-hidden="true" className="ml-1 inline h-4 w-4"/></button>}</nav>
    <footer className="text-sm">Dieudonne Partner Hub · Created by and Researched by Chery Talent Management Agency</footer>
  </div></div>;
}
