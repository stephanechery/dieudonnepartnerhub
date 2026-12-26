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

// https://www.cdc.gov/hearher/maternal-warning-signs/index.html
// https://medlineplus.gov/ency/patientinstructions/000628.htm
const HEALING = {
  en:{
    title:"Her Body Is Healing  -  What You Need to Know",
    intro:"Birth is a major physical event. Whether vaginal or cesarean, her body has done something extraordinary and needs significant time to recover. Understanding what she is going through helps you show up with appropriate support instead of unintentional pressure.",
    physical:[
      {item:"Bleeding after birth (lochia)",detail:"Bleeding should gradually ease. If it increases, contact her care team right away. For heavy bleeding or large blood clots, help her get medical care immediately. Do not wait for a callback."},
      {item:"Perineal soreness and swelling",detail:"Especially after vaginal birth. Ice packs, sitz baths, witch hazel pads, and the peri bottle are her friends. Keep them stocked."},
      {item:"C-section recovery",detail:"A cesarean is major surgery. Offer help with lifting and transportation. Follow her discharge instructions for lifting, driving and incision care."},
      {item:"Breast engorgement and nipple pain",detail:"Whether breastfeeding or not, her milk comes in around day 3-5. This is uncomfortable. Offer cold compresses if not breastfeeding."},
      {item:"Night sweats and hormone shifts",detail:"Changes in hormones after birth can bring night sweats, hair shedding or mood changes. Take her concerns seriously."},
      {item:"Fatigue during recovery",detail:"Broken sleep and caring for a newborn can be tiring. If she suddenly feels very weak or is too exhausted to manage daily tasks, help her get medical care immediately."},
    ],
    your_job:["Keep the peri bottle filled and near the toilet","Keep the medicines and supplies recommended by her care team within reach","Help her position safely for breastfeeding  -  pillows, height, angle","Handle all heavy lifting, especially if c-section","Bring food and water to wherever she is","Do not expect her to host, explain herself, or be available to visitors"],
    discussion:"What surprised you most about her physical recovery? What have you done that helped? What do you wish you had known sooner?",
  },
  es:{
    title:"Su Cuerpo Está Sanando  -  Lo Que Necesitas Saber",
    intro:"El parto es un evento físico importante. Ya sea vaginal o por cesárea, su cuerpo ha hecho algo extraordinario y necesita tiempo significativo para recuperarse.",
    physical:[
      {item:"Sangrado después del parto (loquios)",detail:"El sangrado debería disminuir poco a poco. Si aumenta, comuníquense enseguida con su equipo de salud. Si tiene sangrado abundante o expulsa coágulos grandes, ayúdala a recibir atención médica de inmediato. No esperes a que te devuelvan la llamada."},
      {item:"Dolor e hinchazón perineal",detail:"Especialmente después del parto vaginal. Bolsas de hielo, baños de asiento, almohadillas de hamamelis son sus amigas."},
      {item:"Recuperación de cesárea",detail:"La cesárea es una cirugía mayor. Ofrécele ayuda para levantar peso y trasladarse. Sigan las indicaciones del alta sobre levantar peso, conducir y cuidar la incisión."},
      {item:"Congestión mamaria y dolor en los pezones",detail:"Ya sea que amamante o no, la leche llega alrededor del día 3-5. Ofrece compresas frías si no amamanta."},
      {item:"Sudores nocturnos y cambios hormonales",detail:"Los cambios hormonales después del parto pueden causar sudores nocturnos, caída del cabello o cambios de ánimo. Toma en serio lo que le preocupa."},
      {item:"Cansancio durante la recuperación",detail:"Dormir a ratos y cuidar a un recién nacido puede agotar. Si de repente se siente muy débil o el cansancio le impide realizar sus tareas diarias, ayúdala a recibir atención médica de inmediato."},
    ],
    your_job:["Mantén el frasco perineobottle lleno cerca del inodoro","Mantén a mano los medicamentos y materiales que le recomendó su equipo de salud","Ayúdala a posicionarse de forma segura para amamantar","Maneja todo el levantamiento pesado","Lleva comida y agua a donde sea que esté","No esperes que reciba visitas o esté disponible"],
    discussion:"¿Qué te sorprendió más de su recuperación física? ¿Qué has hecho que ayudó? ¿Qué desearías haber sabido antes?",
  },
  ht:{
    title:"Kò Li Ap Geri  -  Kisa Ou Bezwen Konnen",
    intro:"Akouchman se yon gwo evènman fizik. Kit se vajinal oswa sezaryèn, kò li fè yon bagay ekstraòdinè epi bezwen tan enpòtan pou rekiperasyon.",
    physical:[
      {item:"Senyen apre akouchman (lokya)",detail:"San an ta dwe diminye piti piti. Si li ogmante, kontakte ekip swen li a tousuit. Si li senyen anpil oswa si gwo boul san soti, ede l jwenn swen medikal tousuit. Pa tann yo rele w tounen."},
      {item:"Doulè ak anfle perineal",detail:"Espesyalman apre akouchman vajinal. Sak glas, sen beny, konprès hamamelis se zanmi li yo."},
      {item:"Rekiperasyon sezaryèn",detail:"Sezaryèn se yon gwo operasyon. Ofri pou w ede l leve bagay epi ede l jwenn transpò. Suiv konsèy yo ba li lè l kite lopital la pou leve bagay, kondui ak pran swen kote yo te opere l la."},
      {item:"Konjesyon tete ak doulè pwent tete",detail:"Kit li bay tete oswa non, lèt li vin alantou jou 3-5. Sa inkonfortab."},
      {item:"Swe lannuit ak chanjman òmònal",detail:"Chanjman nan òmòn apre akouchman ka fè l swe lannuit, pèdi cheve oswa santi emosyon l chanje. Pran sa k ap enkyete l oserye."},
      {item:"Fatig pandan l ap refè",detail:"Lè dòmi l koupe souvan epi l ap pran swen yon tibebe ki fèk fèt, li ka santi l fatige. Si li vin fèb anpil bridsoukou oswa li twò fatige pou l fè sa l konn fè chak jou, ede l jwenn swen medikal tousuit."},
    ],
    your_job:["Kenbe boutèy peri plen pre twalèt la","Kenbe medikaman ak materyèl ekip swen li a rekòmande yo toupre li","Ede li pozisyone san danje pou bay tete","Jere tout travay lou","Pote manje ak dlo kote li ye","Pa tann li resevwa vizitè oswa disponib"],
    discussion:"Ki sa ki pi sipriz ou sou rekiperasyon fizik li? Kisa ou fè ki te ede? Kisa ou ta vle te konnen pi bonè?",
  },
  fr:{
    title:"Son Corps Guérit  -  Ce que Vous Devez Savoir",
    intro:"L'accouchement est un événement physique majeur. Qu'il soit vaginal ou par césarienne, son corps a fait quelque chose d'extraordinaire et a besoin de temps significatif pour récupérer.",
    physical:[
      {item:"Saignements après l’accouchement (lochies)",detail:"Les saignements devraient diminuer peu à peu. S’ils augmentent, contactez son équipe soignante sans tarder. Si elle saigne abondamment ou perd de gros caillots de sang, aidez-la à obtenir des soins médicaux immédiatement. N’attendez pas qu’on vous rappelle."},
      {item:"Douleur et gonflement périnéal",detail:"Surtout après un accouchement vaginal. Poches de glace, bains de siège, coussinets à l'hamamélis sont ses amis."},
      {item:"Récupération de la césarienne",detail:"Une césarienne est une opération importante. Proposez de porter les charges et d’assurer les trajets. Suivez les consignes de sortie pour le port de charges, la conduite et les soins de la cicatrice."},
      {item:"Engorgement mammaire et douleur aux mamelons",detail:"Que vous allaitiez ou non, le lait arrive vers le jour 3-5."},
      {item:"Sueurs nocturnes et changements hormonaux",detail:"Les changements hormonaux après l’accouchement peuvent entraîner des sueurs nocturnes, une chute de cheveux ou des changements d’humeur. Prenez ses inquiétudes au sérieux."},
      {item:"Fatigue pendant la récupération",detail:"Le sommeil interrompu et les soins au nouveau-né peuvent être fatigants. Si elle se sent soudain très faible ou si l’épuisement l’empêche de faire ses activités quotidiennes, aidez-la à obtenir des soins médicaux immédiatement."},
    ],
    your_job:["Gardez la bouteille péri remplie près des toilettes","Gardez à portée de main les médicaments et le matériel recommandés par son équipe soignante","Aidez-la à se positionner en sécurité pour allaiter","Gérez tout levage lourd","Apportez nourriture et eau où qu'elle soit","Ne vous attendez pas à ce qu'elle reçoive des visiteurs ou soit disponible"],
    discussion:"Qu'est-ce qui vous a le plus surpris dans sa récupération physique? Qu'avez-vous fait qui a aidé? Qu'auriez-vous voulu savoir plus tôt?",
  },
};

// https://www.cdc.gov/mmwr/volumes/69/wr/mm6919a2.htm (2018 PRAMS, 31 sites)
const depressionFigure = {
  en:{value:"About 1 in 8",label:"Women surveyed after a recent live birth who reported postpartum depression symptoms (CDC, 2018)"},
  es:{value:"Aproximadamente 1 de cada 8",label:"Mujeres encuestadas tras el nacimiento reciente de un bebé vivo que informaron síntomas de depresión posparto (CDC, 2018)"},
  ht:{value:"Anviwon 1 sou 8",label:"Fanm ki te fèk akouche yon tibebe vivan e ki te di nan sondaj la yo te gen sentòm depresyon apre akouchman (CDC, 2018)"},
  fr:{value:"Environ 1 sur 8",label:"Femmes interrogées peu après une naissance vivante ayant signalé des symptômes de dépression post-partum (CDC, 2018)"},
};

// Keep these visible in both help panels, independent of the anxiety accordion.
const physicalWarnings = {
  en:["She has heavy bleeding or passes large blood clots.","Her heart is racing or she has trouble breathing. Do not assume it is anxiety."],
  es:["Tiene sangrado abundante o expulsa coágulos grandes.","El corazón le late muy rápido o le cuesta respirar. No des por hecho que es ansiedad."],
  ht:["Li senyen anpil oswa gwo boul san soti.","Kè l ap bat vit oswa li gen difikilte pou l respire. Pa panse se enkyetid sèlman."],
  fr:["Elle saigne abondamment ou perd de gros caillots de sang.","Son cœur bat très vite ou elle a du mal à respirer. Ne mettez pas cela sur le compte de l’anxiété."],
};

const MOOD = {
  en:{
    title:"Postpartum Mood: What Is Normal and What Is Not",
    intro:"Mood changes are common after birth. Listen to what she tells you and help her get care when she needs it.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Crying, sadness, irritability or feeling sensitive in the first two weeks after birth.",why:"Changes in hormones and sleep can play a part.",normal:true,action:"Listen and help her rest and eat. Contact her care team if symptoms persist beyond two weeks, or sooner if they are intense or worrying."},
      {name:"Postpartum Depression",color:"purple",what:"Lasting sadness, hopelessness, feeling like a bad mother, difficulty bonding with the baby, pulling away from others or struggling with everyday tasks.",why:"Depression is a medical condition. It is not her fault.",normal:false,action:"Help her contact her care team right away. Offer to call or go with her if she wants. She does not have to wait two weeks to ask for help."},
      {name:"Postpartum Anxiety",color:"orange",what:"Constant worry, racing or unwanted thoughts, or being unable to sleep even when the baby sleeps.",why:"Anxiety can occur with or without depression. Treatment can help.",normal:false,action:"Listen and offer to help her describe her symptoms to her care team promptly. For any emergency sign above, get medical care immediately."},
      {name:"Postpartum Psychosis",color:"red",what:"Hallucinations, delusions, confusion, rapid mood swings, paranoia. Rare but serious.",why:"Medical emergency. Requires immediate psychiatric care.",normal:false},
    ],
    your_signs:["She seems to not connect with the baby","She cries most of the day and it is not improving","She says she made a mistake having this baby","She seems afraid of being alone with the baby"],
    discussion:"Do you know the warning signs for postpartum depression? Has she told you how she is feeling emotionally? What would you do if you noticed the signs?",
  },
  es:{
    title:"Estado de Ánimo Postparto: Qué Es Normal y Qué No",
    intro:"Los cambios de ánimo son comunes después del parto. Escucha lo que te dice y ayúdala a recibir atención cuando la necesite.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Llanto, tristeza, irritabilidad o mayor sensibilidad en las dos primeras semanas después del parto.",why:"Los cambios hormonales y del sueño pueden influir.",normal:true,action:"Escúchala y ayúdala a descansar y a comer. Contacten a su equipo de salud si los síntomas duran más de dos semanas, o antes si son intensos o preocupantes."},
      {name:"Depresión Postparto",color:"purple",what:"Tristeza persistente, desesperanza, sentirse mala madre, dificultad para crear un vínculo con el bebé, aislamiento o dificultad para hacer las tareas diarias.",why:"La depresión es una afección médica. No es culpa suya.",normal:false,action:"Ayúdala a contactar a su equipo de salud de inmediato. Ofrécete a llamar o a acompañarla si quiere. No tiene que esperar dos semanas para pedir ayuda."},
      {name:"Ansiedad Postparto",color:"orange",what:"Preocupación constante, pensamientos acelerados o no deseados, o dificultad para dormir incluso cuando el bebé duerme.",why:"La ansiedad puede presentarse con o sin depresión. El tratamiento puede ayudar.",normal:false,action:"Escúchala y ofrécele ayuda para explicar pronto sus síntomas a su equipo de salud. Ante cualquiera de las señales de urgencia anteriores, busquen atención médica de inmediato."},
      {name:"Psicosis Postparto",color:"red",what:"Alucinaciones, delirios, confusión, cambios de humor rápidos. Raro pero grave.",why:"Emergencia médica. Requiere atención psiquiátrica inmediata.",normal:false},
    ],
    your_signs:["Parece no conectar con el bebé","Llora la mayor parte del día y no mejora","Dice que cometió un error al tener este bebé","Parece tener miedo de estar sola con el bebé"],
    discussion:"¿Conoces las señales de advertencia para la depresión postparto? ¿Te ha dicho cómo se siente emocionalmente? ¿Qué harías si notaras las señales?",
  },
  ht:{
    title:"Emosyon Apre Akouchman: Kisa Ki Nòmal ak Kisa Ki Pa Nòmal",
    intro:"Emosyon yo konn chanje apre akouchman. Koute sa li di w epi ede l jwenn swen lè li bezwen sa.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Li ka kriye, santi l tris, fache fasil oswa vin pi sansib nan de premye semèn apre akouchman an.",why:"Chanjman nan òmòn ak nan fason li dòmi ka jwe yon wòl.",normal:true,action:"Koute l epi ede l repoze l ak manje. Kontakte ekip swen li a si sentòm yo dire plis pase de semèn, oswa pi bonè si yo grav oswa yo bay enkyetid."},
      {name:"Depresyon Apre Akouchman",color:"purple",what:"Tristès ki pa pase, dezespwa, santiman li pa yon bon manman, difikilte pou l devlope yon lyen ak tibebe a, pou l rete an kontak ak lòt moun oswa pou l fè sa l konn fè chak jou.",why:"Depresyon se yon pwoblèm sante. Se pa fòt li.",normal:false,action:"Ede l kontakte ekip swen li a tousuit. Ofri pou w rele oswa akonpaye l si li vle. Li pa bezwen tann de semèn pou l mande èd."},
      {name:"Enkyetid Apre Akouchman",color:"orange",what:"Li toujou ap enkyete, panse yo ap kouri nan tèt li, li gen panse li pa vle oswa li pa ka dòmi menm lè tibebe a ap dòmi.",why:"Li ka gen enkyetid kit li gen depresyon kit li pa genyen l. Tretman ka ede l.",normal:false,action:"Koute l epi ofri pou w ede l esplike ekip swen li a sentòm li yo san pèdi tan. Pou nenpòt nan siy ijans ki anwo yo, chèche swen medikal tousuit."},
      {name:"Sikoz apre akouchman",color:"red",what:"Li wè oswa tande bagay ki pa la, li kwè bagay ki pa vre, li ka santi l pèdi, emosyon l ka chanje vit oswa li ka sispèk lòt moun vle fè l mal. Sa ra men li grav.",why:"Se yon ijans medikal ki mande swen sikyatrik tousuit.",normal:false},
    ],
    your_signs:["Li parèt pa konekte ak bebe a","Li kriye pifò jounen a epi li pa amelyore","Li di li fè yon erè pou yo gen bebe sa a","Li parèt pè pou yo sèl avèk bebe a"],
    discussion:"Eske ou konnen siy avètisman pou depresyon apre akouchman? Eske li te di ou kijan li santi li emosyonèlman? Kisa ou ta fè si ou te remake siy yo?",
  },
  fr:{
    title:"Humeur Post-partum: Ce qui Est Normal et Ce qui Ne l'Est Pas",
    intro:"Les changements d’humeur sont fréquents après l’accouchement. Écoutez ce qu’elle vous dit et aidez-la à obtenir les soins dont elle a besoin.",
    types:[
      {name:"Baby Blues",color:"blue",what:"Pleurs, tristesse, irritabilité ou sensibilité accrue dans les deux premières semaines après la naissance.",why:"Les changements hormonaux et les perturbations du sommeil peuvent jouer un rôle.",normal:true,action:"Écoutez-la et aidez-la à se reposer et à manger. Contactez son équipe soignante si les symptômes durent plus de deux semaines, ou plus tôt s’ils sont intenses ou inquiétants."},
      {name:"Dépression Post-partum",color:"purple",what:"Tristesse persistante, désespoir, sentiment d’être une mauvaise mère, difficulté à créer un lien avec le bébé, repli sur soi ou difficulté à accomplir les tâches quotidiennes.",why:"La dépression est une maladie. Ce n’est pas sa faute.",normal:false,action:"Aidez-la à contacter son équipe soignante sans attendre. Proposez de téléphoner ou de l’accompagner si elle le souhaite. Elle n’a pas à attendre deux semaines pour demander de l’aide."},
      {name:"Anxiété Post-partum",color:"orange",what:"Inquiétude constante, pensées qui s’emballent ou s’imposent, impossibilité de dormir même quand le bébé dort.",why:"L’anxiété peut survenir avec ou sans dépression. Un traitement peut aider.",normal:false,action:"Écoutez-la et proposez de l’aider à décrire rapidement ses symptômes à son équipe soignante. Si l’un des signes d’urgence ci-dessus apparaît, obtenez des soins médicaux immédiatement."},
      {name:"Psychose Post-partum",color:"red",what:"Hallucinations, délires, confusion, sautes d'humeur rapides. Rare mais grave.",why:"Urgence médicale. Nécessite des soins psychiatriques immédiats.",normal:false},
    ],
    your_signs:["Elle semble ne pas se connecter avec le bébé","Elle pleure la plupart du temps et ça ne s'améliore pas","Elle dit qu'elle a fait une erreur d'avoir ce bébé","Elle semble avoir peur d'être seule avec le bébé"],
    discussion:"Connaissez-vous les signes d'alerte de la dépression post-partum? Vous a-t-elle dit comment elle se sent émotionnellement? Que feriez-vous si vous remarquiez les signes?",
  },
};

// https://www.cdc.gov/infant-toddler-nutrition/breastfeeding/how-much-and-how-often.html
// https://www.cdc.gov/infant-toddler-nutrition/breastfeeding/pumping-breast-milk.html
const SLEEP = {
  en:{title:"Protecting Her Sleep",
    intro:"Interrupted sleep can make recovery harder. Ask her what kind of help would make it easier to rest.",
    rules:[
      {rule:"Plan the first shift together",detail:"Agree on when to take over. Offer to change diapers, soothe the baby and bring the baby to her for feeds if she wants."},
      {rule:"Know when to wake her",detail:"Follow the feeding and care plan you agreed on with her and the care team. Wake her as needed for feeding, pumping or care, and whenever she asks."},
      {rule:"Build a feeding station",detail:"Stock one spot in the house with everything needed for a feeding session so she does not have to search at 3 AM. Water, snacks, phone charger, burp cloth, extra wipes."},
      {rule:"Protect nap windows",detail:"Ask when she wants to rest. Offer to handle visitors and calls without missing feeds or care."},
      {rule:"Offer a longer shift",detail:"If it works for her, take on more of the night routine. Do not skip or delay feeds, pumping or needed care to stretch a sleep break."},
    ],
    discussion:"How are you currently splitting overnight duties? What shift are you taking? What would change if you took the first shift every night for two weeks?",
  },
  es:{title:"Proteger Su Sueño",
    intro:"Dormir a ratos puede dificultar la recuperación. Pregúntale qué ayuda le permitiría descansar mejor.",
    rules:[
      {rule:"Planeen el primer turno juntos",detail:"Acuerden cuándo te harás cargo. Si ella quiere, ofrécete a cambiar pañales, calmar al bebé y llevárselo para las tomas."},
      {rule:"Acuerden cuándo despertarla",detail:"Sigue el plan de alimentación y cuidados acordado con ella y el equipo de salud. Despiértala cuando haga falta para alimentar al bebé, extraerse leche o recibir cuidados, y cuando ella lo pida."},
      {rule:"Construye una estación de alimentación",detail:"Abastece un lugar con todo lo necesario para una sesión de alimentación."},
      {rule:"Protege las ventanas de siesta",detail:"Pregúntale cuándo quiere descansar. Ofrécete a atender las visitas y llamadas sin descuidar las tomas ni los cuidados."},
      {rule:"Ofrécete a cubrir un turno más largo",detail:"Si a ella le viene bien, asume más tareas nocturnas. Para alargar el descanso, no omitas ni retrases las tomas, la extracción de leche ni los cuidados necesarios."},
    ],
    discussion:"¿Cómo estás dividiendo actualmente los deberes nocturnos? ¿Qué turno estás tomando? ¿Qué cambiaría si tomaras el primer turno cada noche durante dos semanas?",
  },
  ht:{title:"Pwoteje Dòmi Li",
    intro:"Lè dòmi l koupe souvan, li ka pi difisil pou l refè. Mande l ki èd ki ta pèmèt li repoze l pi byen.",
    rules:[
      {rule:"Planifye premye tou a ansanm",detail:"Antann nou sou ki lè w ap pran relèv la. Si li vle, ofri pou w chanje kouchèt, kalme tibebe a epi pote tibebe a ba li pou l manje."},
      {rule:"Konnen ki lè pou w reveye l",detail:"Suiv plan nou fè ak li ansanm ak ekip swen an pou nouri tibebe a ak bay swen. Reveye l lè sa nesesè pou l nouri tibebe a, tire lèt oswa resevwa swen, epi chak fwa li mande w sa."},
      {rule:"Konstwi yon estasyon manje",detail:"Estoke yon kote kay ak tout sa ki nesesè pou yon sesyon manje."},
      {rule:"Pwoteje fenèt siyès",detail:"Mande l ki lè li vle repoze l. Ofri pou w okipe vizit ak apèl san w pa neglije lè pou bay tibebe a manje oswa lè pou bay swen."},
      {rule:"Ofri pou w pran yon tou ki pi long",detail:"Si sa bon pou li, pran plis responsablite lannuit. Pa sote ni retade lè pou nouri tibebe a, tire lèt oswa bay swen ki nesesè pou l ka dòmi pi lontan."},
    ],
    discussion:"Kòman ou ap divize kouti lannuit kounye a? Ki travay ou pran? Kisa ki ta chanje si ou te pran premye travay chak lannuit pou de semèn?",
  },
  fr:{title:"Protéger Son Sommeil",
    intro:"Un sommeil interrompu peut compliquer la récupération. Demandez-lui ce qui l’aiderait à mieux se reposer.",
    rules:[
      {rule:"Organisez ensemble le premier relais",detail:"Convenez du moment où vous prendrez le relais. Si elle le souhaite, proposez de changer le bébé, de le calmer et de le lui amener pour les repas."},
      {rule:"Convenez du moment où la réveiller",detail:"Suivez le plan d’alimentation et de soins convenu avec elle et l’équipe soignante. Réveillez-la au besoin pour nourrir le bébé, tirer son lait ou recevoir des soins, et quand elle le demande."},
      {rule:"Construisez une station d'alimentation",detail:"Stockez un endroit avec tout ce qui est nécessaire pour une session d'alimentation."},
      {rule:"Protégez les fenêtres de sieste",detail:"Demandez-lui quand elle souhaite se reposer. Proposez de gérer les visites et les appels sans négliger les repas du bébé ni les soins."},
      {rule:"Proposez un relais plus long",detail:"Si cela lui convient, prenez en charge davantage de tâches la nuit. Ne sautez ni ne retardez les repas du bébé, les séances pour tirer le lait ou les soins nécessaires pour prolonger son sommeil."},
    ],
    discussion:"Comment divisez-vous actuellement les tâches nocturnes? Quel quart prenez-vous? Qu'est-ce qui changerait si vous preniez le premier quart chaque nuit pendant deux semaines?",
  },
};

const GENERIC = {
  en:{
    0:{title:"What Is Postpartum?",text:"This guide focuses on the first 12 weeks after birth, sometimes called the fourth trimester. Urgent warning signs can also occur later in the year after birth. Her body is healing, her hormones are resetting, she is learning to feed a newborn, and her identity is shifting. This is the most vulnerable period in new parenthood. Your presence, your effort, and your willingness to do things without being asked are the most important factors in how this period goes for your whole family."},
    4:{title:"Baby Care Basics",text:"Learn to diaper, swaddle, soothe, and put down to sleep. These are learnable skills. Do not wait for her to teach you. Watch videos. Ask the pediatric nurse. When you can do these things independently, she gets actual rest. If you need her to supervise you with the baby, she cannot rest. Own at least one full care routine completely."},
    5:{title:"Supporting Breastfeeding",text:"Breastfeeding is hard. It is a skill that takes weeks to establish and can involve pain, supply anxiety, latch issues, and massive time investment. Your job is not to suggest formula when it gets hard. Your job is to make breastfeeding easier by handling everything else, bringing the baby to her and taking the baby back, making sure she has water and food at every feeding, and asking what she needs without directing her choices."},
    7:{title:"Your Role Summary",text:"In the postpartum period your job is physical, not emotional performance. Do the laundry. Cook the food. Take the night shift. Call the pediatrician. Manage the visitors. You do not need to be the perfect emotional support person every moment. You need to reduce the load so her body and mind can recover. The most loving thing you can do in the fourth trimester is reduce the number of decisions she has to make."},
  },
  es:{
    0:{title:"¿Qué Es el Postparto?",text:"Esta guía se centra en las primeras 12 semanas después del parto, a veces llamadas el cuarto trimestre. También pueden aparecer señales de urgencia durante el resto del primer año después del parto. Su cuerpo está sanando, sus hormonas se están reiniciando, está aprendiendo a alimentar a un recién nacido y su identidad está cambiando. Tu presencia y tu disposición a hacer las cosas sin que te lo pidan son los factores más importantes."},
    4:{title:"Básicos del Cuidado del Bebé",text:"Aprende a cambiar pañales, envolver, calmar y acostar al bebé. Estas son habilidades que se pueden aprender. No esperes a que ella te enseñe. Si puedes hacer estas cosas de forma independiente, ella puede descansar."},
    5:{title:"Apoyar la Lactancia",text:"La lactancia es difícil. Tu trabajo no es sugerir fórmula cuando se pone difícil. Tu trabajo es hacer que la lactancia sea más fácil manejando todo lo demás y asegurándote de que tenga agua y comida en cada toma."},
    7:{title:"Resumen de Tu Rol",text:"En el período postparto tu trabajo es físico. Haz la ropa. Cocina la comida. Toma el turno de noche. Lo más amoroso que puedes hacer en el cuarto trimestre es reducir el número de decisiones que ella tiene que tomar."},
  },
  ht:{
    0:{title:"Kisa Apre Akouchman Ye?",text:"Gid sa a konsantre sou premye 12 semèn apre akouchman an. Pafwa yo rele yo katriyèm trimès la. Siy ijans ka parèt tou pandan rès premye ane apre akouchman an. Kò li ap geri, òmòn li ap rekonfigire, li ap aprann nouri yon tibebe nouvo, epi idantite li ap chanje. Prezans ou ak volonte ou pou fè bagay san yo mande ou se faktè ki pi enpòtan."},
    4:{title:"Baz Swen Bebe",text:"Aprann chanje kouchèt, vlope, kalme, ak kouche bebe a. Sa yo se konpetans ki ka aprann. Pa tann li anseye ou. Si ou ka fè bagay sa yo endepandamman, li ka reyèlman repoze."},
    5:{title:"Sipòte Alètman",text:"Bay tete difisil. Travay ou se pa sijere bibwon lè sa vin difisil. Travay ou se fè bay tete pi fasil lè ou jere tout lòt bagay epi asire li gen dlo ak manje nan chak manje."},
    7:{title:"Rezime Wòl Ou",text:"Nan peryòd apre akouchman an, travay ou fizik. Fè lesiv. Kwit manje. Pran travay lannuit. Pi bagay ki renmen ou ka fè nan katriyèm trimès la se diminye kantite desizyon li dwe pran."},
  },
  fr:{
    0:{title:"Qu'est-ce que le Post-partum?",text:"Ce guide porte sur les 12 premières semaines après l’accouchement, parfois appelées le quatrième trimestre. Des signes d’urgence peuvent aussi apparaître pendant le reste de la première année après l’accouchement. Son corps guérit, ses hormones se réinitialisent, elle apprend à nourrir un nouveau-né et son identité change. Votre présence et votre volonté de faire les choses sans qu'on vous le demande sont les facteurs les plus importants."},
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
    depressionFigure[lang],
    {value:"#1",label:lang==="en"?"JOB: PROTECT HER SLEEP":lang==="es"?"TRABAJO: PROTEGER SU SUEÑO":lang==="ht"?"TRAVAY: PWOTEJE DÒMI LI":"TRAVAIL: PROTÉGER SON SOMMEIL"},
    {value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES"},
  ];

  const d=({1:HEALING,2:MOOD,3:SLEEP})[section]?.[lang];
  const Icon=sectionIcons[section],ThemeIcon=dark?Sun:Moon;
  const helpTitle=lang==="en"?"When to Get Help":lang==="es"?"Cuándo Buscar Ayuda":lang==="ht"?"Ki Lè Pou Chèche Èd":"Quand Chercher de l'Aide";
  const help=postpartumHelp[lang];
  const copy={...help,signs:[...help.signs,...physicalWarnings[lang]]};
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
