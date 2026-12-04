import React, { useState, useEffect, useId } from "react";
import { BookOpen, MessageCircle, ShieldAlert, HeartHandshake, ClipboardList, Moon, Sun, Check, House, Users, ArrowLeft, ArrowRight } from "lucide-react";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const LANGS = [["en","English"],["es","Español"],["ht","Kreyòl"],["fr","Français"]];
const NAV={
  en:["When It Gets Hard","Gestational Diabetes","Preeclampsia","Preterm Labor & NICU","Bedrest Support","Pregnancy Loss","High-Risk Mindset","Finding Support"],
  es:["Cuando Se Pone Difícil","Diabetes Gestacional","Preeclampsia","Parto Prematuro y UCIN","Apoyo en Reposo","Pérdida del Embarazo","Mentalidad de Alto Riesgo","Encontrar Apoyo"],
  ht:["Lè Sa Vin Difisil","Dyabèt Gwosès","Preyeklampsi","Travay Prematire ak UCIN","Sipò Repo","Pèt Gwosès","Mantal Gwo Risk","Jwenn Sipò"],
  fr:["Quand C'est Difficile","Diabète Gestationnel","Prééclampsie","Travail Prématuré et USIN","Soutien au Repos","Perte de Grossesse","État d'Esprit Haut Risque","Trouver du Soutien"],
};


const COMPLICATIONS={
  gd:{
    en:{title:"Gestational Diabetes: Your Role",
      what:"Gestational diabetes (GD) is a form of diabetes that develops during pregnancy. It affects how cells use sugar and can cause elevated blood sugar levels. It typically develops in the second or third trimester and affects 6-9% of pregnancies. With proper management it does not prevent a healthy birth.",
      her_experience:["Blood glucose testing 4+ times per day  -  finger pricks at specific times","Significant dietary changes  -  lower carbohydrate, higher protein, timed meals","Possible insulin injections if diet alone does not control blood sugar","Increased monitoring appointments and ultrasounds","Anxiety about the baby's size and health","Possible induction before 40 weeks"],
      your_role:[
        {action:"Learn the diet with her",detail:"Do not eat freely in front of her. If she cannot have pasta, do not make pasta. This is one of the highest-impact things you can do  -  reducing the food envy and making the diet feel like a team effort."},
        {action:"Help with blood glucose tracking",detail:"Learn how to use the glucometer. Help log the results. Notice patterns with her. This is tedious daily labor she should not have to do entirely alone."},
        {action:"Never say 'just a little won't hurt'",detail:"It might. The diet is medically prescribed. Do not undermine it even with good intentions."},
        {action:"Attend the nutrition counseling appointment",detail:"If one is offered, go. The information will make you a better support partner."},
        {action:"Prepare GD-friendly meals",detail:"Learn 3-5 meals that work within her dietary guidelines. This is one of the most practical forms of care available."},
      ],
      after:"GD typically resolves after birth. She will be tested at 6-8 weeks postpartum. Women who had GD have a higher lifetime risk of developing Type 2 diabetes  -  healthy eating and exercise habits matter long term.",
      discussion:"How has GD changed your daily routines? What has been hardest about managing this? What would make the dietary restrictions easier to live with?",
    },
    es:{title:"Diabetes Gestacional: Tu Rol",
      what:"La diabetes gestacional (DG) es una forma de diabetes que se desarrolla durante el embarazo. Afecta cómo las células usan el azúcar y puede causar niveles elevados de azúcar en sangre. Afecta al 6-9% de los embarazos. Con manejo adecuado no impide un parto saludable.",
      her_experience:["Pruebas de glucosa en sangre 4+ veces al día","Cambios dietéticos significativos  -  menos carbohidratos, más proteínas","Posibles inyecciones de insulina si la dieta sola no controla el azúcar","Aumento de citas de seguimiento y ultrasonidos","Posible inducción antes de las 40 semanas"],
      your_role:[
        {action:"Aprende la dieta con ella",detail:"No comas libremente frente a ella. Si no puede comer pasta, no hagas pasta. Reduce la envidia por la comida y hace que la dieta se sienta como un esfuerzo de equipo."},
        {action:"Ayuda con el seguimiento de glucosa",detail:"Aprende a usar el glucómetro. Ayuda a registrar los resultados. Nota los patrones con ella."},
        {action:"Nunca digas 'un poco no hará daño'",detail:"Podría hacerlo. La dieta está prescrita médicamente. No la socaves incluso con buenas intenciones."},
        {action:"Asiste a la cita de nutrición",detail:"Si se ofrece una, ve. La información te hará un mejor apoyo."},
        {action:"Prepara comidas aptas para DG",detail:"Aprende 3-5 comidas que funcionen dentro de sus pautas dietéticas."},
      ],
      after:"La DG típicamente se resuelve después del parto. Será evaluada a las 6-8 semanas postparto. Las mujeres que tuvieron DG tienen un mayor riesgo de diabetes tipo 2.",
      discussion:"¿Cómo ha cambiado la DG tus rutinas diarias? ¿Qué ha sido lo más difícil de manejar? ¿Qué haría las restricciones dietéticas más fáciles de sobrellevar?",
    },
    ht:{title:"Dyabèt Gwosès: Wòl Ou",
      what:"Dyabèt gwosès (DG) se yon fòm dyabèt ki devlope pandan gwosès. Li afekte 6-9% gwosès. Ak jestyon apwopriye li pa anpeche yon akouchman an sante.",
      her_experience:["Tès glukoz san 4+ fwa pa jou","Chanjman dyetètik enpòtan  -  mwens kabohidrat, plis pwoteyin","Enjeksyon enselin posib si dyèt sèl pa kontwole sik","Ogmantasyon randevou suivi ak ekografi","Endiksyon posib anvan 40 semèn"],
      your_role:[
        {action:"Aprann dyèt la avèk li",detail:"Pa manje libreman devan li. Si li pa ka manje pâtes, pa fè pâtes. Sa diminye jalouzi manje ak fè dyèt la santi yon efò ekip."},
        {action:"Ede ak swivi glukoz",detail:"Aprann kòman itilize glukometè a. Ede anrejistre rezilta yo. Remake modèl avèk li."},
        {action:"Janm di 'yon ti jan pa fè mal'",detail:"Li ka fè. Dyèt la preskri medikal. Pa minye li menm ak bon entansyon."},
        {action:"Asiste randevou konsèy nitrisyon",detail:"Si yo ofri youn, ale. Enfòmasyon an pral fè ou yon pi bon sipò."},
        {action:"Prepare repa apwopriye DG",detail:"Aprann 3-5 repa ki travay nan gid dyetètik li yo."},
      ],
      after:"DG tipikman rezoud apre akouchman. Li pral teste nan 6-8 semèn apre akouchman. Fanm ki te gen DG gen plis risk pou devlope Dyabèt Tip 2.",
      discussion:"Kòman DG chanje woutinn jounalyè ou? Ki sa ki pi difisil nan jere sa a? Kisa ki ta fè restriksyon dyetètik yo pi fasil pou viv ak yo?",
    },
    fr:{title:"Diabète Gestationnel: Votre Rôle",
      what:"Le diabète gestationnel (DG) est une forme de diabète qui se développe pendant la grossesse. Il affecte 6-9% des grossesses. Avec une gestion appropriée, il ne prévient pas un accouchement en bonne santé.",
      her_experience:["Tests de glycémie 4+ fois par jour","Changements alimentaires significatifs  -  moins de glucides, plus de protéines","Injections d'insuline possibles si le régime seul ne contrôle pas la glycémie","Augmentation des rendez-vous de suivi et des échographies","Induction possible avant 40 semaines"],
      your_role:[
        {action:"Apprenez le régime avec elle",detail:"Ne mangez pas librement devant elle. Si elle ne peut pas manger de pâtes, ne faites pas de pâtes. Cela réduit l'envie alimentaire et fait du régime un effort d'équipe."},
        {action:"Aidez au suivi de la glycémie",detail:"Apprenez à utiliser le glucomètre. Aidez à enregistrer les résultats. Remarquez les tendances avec elle."},
        {action:"Ne dites jamais 'un peu ne fera pas de mal'",detail:"Peut-être que si. Le régime est prescrit médicalement. Ne le sapez pas même avec de bonnes intentions."},
        {action:"Assistez au rendez-vous de conseil nutritionnel",detail:"Si un est proposé, allez-y. L'information fera de vous un meilleur soutien."},
        {action:"Préparez des repas adaptés au DG",detail:"Apprenez 3-5 repas qui fonctionnent dans ses directives alimentaires."},
      ],
      after:"Le DG se résout généralement après l'accouchement. Elle sera testée à 6-8 semaines post-partum. Les femmes qui ont eu un DG ont un risque plus élevé de développer le diabète de type 2.",
      discussion:"Comment le DG a-t-il changé vos routines quotidiennes? Qu'est-ce qui a été le plus difficile à gérer? Qu'est-ce qui rendrait les restrictions alimentaires plus faciles à vivre?",
    },
  },
  preeclampsia:{
    en:{title:"Preeclampsia: Warning Signs You Must Know",
      what:"Preeclampsia is a serious condition that develops after 20 weeks of pregnancy, characterized by high blood pressure and signs of organ damage  -  most commonly to the liver and kidneys. It affects 5-8% of pregnancies and can progress rapidly. It is one of the leading causes of maternal mortality. It is not caused by anything she did wrong.",
      warning_signs:["Severe headache that does not respond to acetaminophen","Visual changes: blurring, seeing spots or flashes, sensitivity to light","Severe pain in the upper right abdomen or shoulder  -  this is a critical sign","Sudden significant swelling of face, hands, or feet","Rapid weight gain (more than 2 lbs in a week from fluid)","Difficulty breathing"],
      critical:"If she develops severe headache, vision changes, or upper right abdominal pain  -  do not wait for a scheduled appointment. Call her provider immediately or take her to the emergency room. These are signs of severe preeclampsia that can progress to seizure (eclampsia) or HELLP syndrome.",
      your_role:[
        "Know the warning signs. Memorize them.",
        "Do not dismiss any of these symptoms as 'just pregnancy'",
        "Be the one who insists on calling the provider when she tries to wait it out",
        "Know which hospital she will deliver at and the fastest route",
        "If she is admitted for monitoring: be present, take notes, ask questions",
        "Learn to take her blood pressure if home monitoring is prescribed",
      ],
      discussion:"Do you know the warning signs of preeclampsia? Have you memorized them? What would you do if she developed a severe headache in the middle of the night?",
    },
    es:{title:"Preeclampsia: Señales de Advertencia que Debes Conocer",
      what:"La preeclampsia es una condición seria que se desarrolla después de las 20 semanas de embarazo, caracterizada por presión arterial alta y signos de daño orgánico. Afecta al 5-8% de los embarazos y puede progresar rápidamente. Es una de las principales causas de mortalidad materna.",
      warning_signs:["Dolor de cabeza severo que no responde al acetaminofén","Cambios visuales: visión borrosa, ver manchas o destellos","Dolor severo en el abdomen superior derecho o hombro  -  señal crítica","Hinchazón repentina significativa de cara, manos o pies","Aumento de peso rápido (más de 1 kg en una semana)","Dificultad para respirar"],
      critical:"Si desarrolla dolor de cabeza severo, cambios visuales o dolor abdominal superior derecho  -  no esperes una cita programada. Llama a su proveedor inmediatamente o llévala a urgencias.",
      your_role:[
        "Conoce las señales de advertencia. Memorízalas.",
        "No desestimes ninguno de estos síntomas como 'solo embarazo'",
        "Sé quien insiste en llamar al proveedor cuando ella intenta esperar",
        "Conoce cuál hospital para el parto y la ruta más rápida",
        "Si es ingresada para monitoreo: sé presente, toma notas, haz preguntas",
        "Aprende a tomar su presión arterial si se prescribe monitoreo en casa",
      ],
      discussion:"¿Conoces las señales de advertencia de la preeclampsia? ¿Las has memorizado? ¿Qué harías si desarrollara un dolor de cabeza severo en medio de la noche?",
    },
    ht:{title:"Preyeklampsi: Siy Avètisman Ou Dwe Konnen",
      what:"Preyeklampsi se yon kondisyon grav ki devlope apre 20 semèn gwosès, karakterize pa tansyon wo ak siy domaj ògàn. Li afekte 5-8% gwosès epi ka pwogresi rapidman. Se youn nan pi gwo kòz mortalite manman.",
      warning_signs:["Tèt fè mal grav ki pa reponn ak acetaminofèn","Chanjman vizyon: bwouya, wè tach oswa flash","Doulè grav nan vant anlè dwat oswa zepòl  -  siy kritik","Anfle sibit enpòtan nan figi, men, oswa pye","Pran pwa rapid (plis pase 1 kg nan yon semèn)","Difikilte respire"],
      critical:"Si li devlope tèt fè mal grav, chanjman vizyon, oswa doulè vant anlè dwat  -  pa tann yon randevou planifye. Rele pwofesyonèl li imedyatman oswa pote li nan sal ijans.",
      your_role:[
        "Konnen siy avètisman yo. Memorize yo.",
        "Pa rejte okenn nan sentòm sa yo kòm 'jis gwosès'",
        "Se ou ki enstike rele pwofesyonèl lè li eseye tann",
        "Konnen ki lopital pou akouchman ak wout ki pi rapid",
        "Si yo admèt li pou siveyans: prezan, pran nòt, poze kesyon",
        "Aprann pran tansyon li si siveyans lakay preskri",
      ],
      discussion:"Eske ou konnen siy avètisman preyeklampsi? Eske ou memorize yo? Kisa ou ta fè si li ta devlope yon tèt fè mal grav nan mitan lannuit?",
    },
    fr:{title:"Prééclampsie: Signes d'Alerte que Vous Devez Connaître",
      what:"La prééclampsie est une condition grave qui se développe après 20 semaines de grossesse, caractérisée par une tension artérielle élevée et des signes de dommages aux organes. Elle affecte 5-8% des grossesses et peut progresser rapidement. C'est l'une des principales causes de mortalité maternelle.",
      warning_signs:["Maux de tête sévères ne répondant pas au paracétamol","Changements visuels: vision floue, voir des points ou des éclairs","Douleur sévère dans l'abdomen supérieur droit ou l'épaule  -  signe critique","Gonflement soudain et significatif du visage, des mains ou des pieds","Prise de poids rapide (plus de 1 kg en une semaine)","Difficulté à respirer"],
      critical:"Si elle développe des maux de tête sévères, des changements visuels ou des douleurs abdominales supérieures droites  -  n'attendez pas un rendez-vous prévu. Appelez immédiatement son prestataire ou amenez-la aux urgences.",
      your_role:[
        "Connaissez les signes d'alerte. Mémorisez-les.",
        "Ne minimisez aucun de ces symptômes comme 'juste la grossesse'",
        "Soyez celui qui insiste pour appeler le prestataire quand elle essaie d'attendre",
        "Connaissez quel hôpital pour l'accouchement et le chemin le plus rapide",
        "Si elle est admise pour surveillance: soyez présent, prenez des notes, posez des questions",
        "Apprenez à prendre sa tension artérielle si une surveillance à domicile est prescrite",
      ],
      discussion:"Connaissez-vous les signes d'alerte de la prééclampsie? Les avez-vous mémorisés? Que feriez-vous si elle développait des maux de tête sévères au milieu de la nuit?",
    },
  },
  loss:{
    en:{title:"Pregnancy Loss: How to Walk Alongside Her",
      what:"Approximately 1 in 4 known pregnancies ends in miscarriage. Stillbirth affects approximately 1 in 100 pregnancies. These are not rare events. They are not talked about enough, and partners are frequently the most isolated people in the room  -  expected to be strong while experiencing their own profound grief.",
      her_grief:["She may feel her body failed her  -  this is almost never true, and rarely something that could have been prevented","She may feel guilt, even without logical cause","She may feel angry  -  at you, at pregnant people, at the world","She may not want comfort, information, or silver linings","She may need to talk about the baby as a baby  -  not a pregnancy, not a loss","Her grief does not have a timeline. Yours does not either."],
      your_grief:["Your grief is real even if it is less visible","You may feel pressure to be strong for her while having no one to be strong for you","You may have processed differently  -  faster or slower  -  and this can create distance","Finding someone to talk to  -  a therapist, a trusted friend, a loss support group  -  is not betrayal","Your grief does not have to look like hers to be valid"],
      what_to_say:[
        {say:"I am so sorry.",why:"Simple. True. Does not ask anything of her."},
        {say:"You do not have to say anything. I am here.",why:"Removes the pressure to perform grief in the way others expect."},
        {say:"Tell me about them.",why:"Treats the baby as a person worth naming and knowing."},
        {say:"I loved them too.",why:"Acknowledges that the loss is shared."},
        {say:"I do not know what to say but I am not going anywhere.",why:"Honesty about helplessness without abandonment."},
      ],
      avoid:["At least you know you can get pregnant","Everything happens for a reason","You can always try again","It was so early","At least it happened now and not later","She is in a better place","Try to stay positive"],
      practical:["Handle the paperwork and calls she cannot make","Research whether they want any remembrance items  -  some hospitals offer footprints, photos, or a memory box","Ask about a memorial or ritual if that would be meaningful","Check in consistently in the weeks after  -  the world moves on faster than she does","Mark the due date in your calendar and acknowledge it"],
      discussion:"How did you experience the loss differently from her? What did you need that you did not get? What can you do to make sure both of your grief is acknowledged?",
    },
    es:{title:"Pérdida del Embarazo: Cómo Caminar a Su Lado",
      what:"Aproximadamente 1 de cada 4 embarazos conocidos termina en aborto espontáneo. Los mortinatos afectan aproximadamente a 1 de cada 100 embarazos. Los compañeros son frecuentemente las personas más aisladas  -  se espera que sean fuertes mientras experimentan su propio dolor.",
      her_grief:["Puede sentir que su cuerpo la falló  -  esto casi nunca es verdad","Puede sentir culpa, incluso sin causa lógica","Puede sentir ira  -  contigo, con personas embarazadas, con el mundo","Puede necesitar hablar del bebé como un bebé  -  no una pérdida","Su duelo no tiene cronograma. El tuyo tampoco."],
      your_grief:["Tu duelo es real incluso si es menos visible","Puedes sentir presión de ser fuerte para ella sin nadie para ser fuerte para ti","Encontrar alguien con quien hablar no es traición","Tu duelo no tiene que verse como el de ella para ser válido"],
      what_to_say:[
        {say:"Lo siento mucho.",why:"Simple. Verdadero. No le pide nada."},
        {say:"No tienes que decir nada. Estoy aquí.",why:"Elimina la presión de expresar el duelo como otros esperan."},
        {say:"Cuéntame sobre ellos.",why:"Trata al bebé como una persona digna de ser nombrada."},
        {say:"Yo también los amaba.",why:"Reconoce que la pérdida es compartida."},
        {say:"No sé qué decir pero no me voy a ningún lado.",why:"Honestidad sobre la impotencia sin abandono."},
      ],
      avoid:["Al menos sabes que puedes quedar embarazada","Todo pasa por una razón","Siempre pueden intentarlo de nuevo","Era tan temprano","Trata de mantenerte positiva"],
      practical:["Maneja el papeleo y las llamadas que ella no puede hacer","Pregunta sobre artículos de recuerdo que el hospital puede ofrecer","Señala la fecha prevista de parto en tu calendario y reconócela"],
      discussion:"¿Cómo experimentaste la pérdida de manera diferente a ella? ¿Qué necesitabas que no obtuviste? ¿Qué puedes hacer para asegurarte de que el duelo de ambos sea reconocido?",
    },
    ht:{title:"Pèt Gwosès: Kòman Mache Bò Li",
      what:"Anviwon 1 nan 4 gwosès konni fini nan foskouch. Tibebe ki fèt mouri afekte anviwon 1 nan 100 gwosès. Patnè yo souvan moun ki pli izole  -  yo atann yo dwe fò pandan yo eksperyanse pwòp chagren yo.",
      her_grief:["Li ka santi kò li echwe li  -  sa a prèske janm vre","Li ka santi koulpabilite, menm san kòz lojik","Li ka santi kòlè  -  kont ou, kont moun ansent, kont mond lan","Li ka bezwen pale sou bebe a kòm yon bebe  -  pa yon pèt","Chagren li pa gen yon kronoloji. Pa ou tou."],
      your_grief:["Chagren ou reyèl menm si li mwens vizib","Ou ka santi presyon pou dwe fò pou li san pèsòn pou dwe fò pou ou","Jwenn yon moun pou pale avèk yo pa trayi","Chagren ou pa bezwen sanble pa li pou valab"],
      what_to_say:[
        {say:"Mwen trè dezole.",why:"Senp. Vre. Pa mande anyen nan li."},
        {say:"Ou pa bezwen di anyen. Mwen la.",why:"Retire presyon pou eksprime chagren jan lòt moun atann."},
        {say:"Di mwen sou yo.",why:"Trete bebe a kòm yon moun ki merite nonmen ak konnen."},
        {say:"Mwen te renmen yo tou.",why:"Rekonèt ke pèt la pataje."},
        {say:"Mwen pa konnen kisa pou di men mwen pa prale.",why:"Onèstete sou enpotans san abandone."},
      ],
      avoid:["Omwen ou konnen ou ka ansent","Tout bagay rive pou yon rezon","Ou ka toujou eseye ankò","Li te tèlman bonè","Eseye rete pozitif"],
      practical:["Jere papye ak apèl li pa ka fè","Mande sou atik souvni lopital ka ofri","Mete dat pwevi nan kalandriye ou epi rekonèt li"],
      discussion:"Kòman ou eksperyanse pèt la diferaman pase li? Kisa ou te bezwen ou pa te jwenn? Kisa ou ka fè pou asire chagren tou de nou rekonèt?",
    },
    fr:{title:"Perte de Grossesse: Comment Marcher à Ses Côtés",
      what:"Environ 1 grossesse connue sur 4 se termine par une fausse couche. Les mortinatalités affectent environ 1 grossesse sur 100. Les partenaires sont fréquemment les personnes les plus isolées  -  attendus d'être forts tout en vivant leur propre deuil profond.",
      her_grief:["Elle peut sentir que son corps l'a trahie  -  c'est presque jamais vrai","Elle peut ressentir de la culpabilité, même sans raison logique","Elle peut ressentir de la colère  -  contre vous, contre les personnes enceintes, contre le monde","Elle peut avoir besoin de parler du bébé comme d'un bébé  -  pas d'une perte","Son deuil n'a pas de calendrier. Le vôtre non plus."],
      your_grief:["Votre deuil est réel même s'il est moins visible","Vous pouvez ressentir la pression d'être fort pour elle sans personne pour être fort pour vous","Trouver quelqu'un à qui parler n'est pas une trahison","Votre deuil n'a pas à ressembler au sien pour être valide"],
      what_to_say:[
        {say:"Je suis tellement désolé.",why:"Simple. Vrai. Ne lui demande rien."},
        {say:"Tu n'as pas à dire quoi que ce soit. Je suis là.",why:"Enlève la pression d'exprimer le deuil comme les autres s'y attendent."},
        {say:"Parle-moi d'eux.",why:"Traite le bébé comme une personne méritant d'être nommée."},
        {say:"Je les aimais aussi.",why:"Reconnaît que la perte est partagée."},
        {say:"Je ne sais pas quoi dire mais je ne vais nulle part.",why:"Honnêteté sur l'impuissance sans abandon."},
      ],
      avoid:["Au moins tu sais que tu peux tomber enceinte","Tout arrive pour une raison","Vous pourrez toujours réessayer","C'était si tôt","Essaie de rester positive"],
      practical:["Gérez les paperasses et appels qu'elle ne peut pas faire","Renseignez-vous sur les objets de souvenir que l'hôpital peut offrir","Marquez la date prévue d'accouchement dans votre calendrier et reconnaissez-la"],
      discussion:"Comment avez-vous vécu la perte différemment d'elle? De quoi aviez-vous besoin que vous n'avez pas reçu? Que pouvez-vous faire pour vous assurer que le deuil de vous deux est reconnu?",
    },
  },
};

const BEDREST={
  en:{title:"Bedrest Support: When She Cannot Get Up",
    intro:"Prescribed bedrest  -  whether partial or complete  -  is one of the most emotionally and practically challenging complications a pregnant person can face. It removes independence, career, social life, and the ability to prepare for the baby. Your role during bedrest is the most concrete care role of the entire pregnancy.",
    practical:[
      "Handle all cooking, cleaning, laundry, and household management",
      "Set up her bedrest station: water, snacks, remote, phone charger, medications, comfort items all in reach",
      "Coordinate visitors so she has company without being drained",
      "Handle all communications with family who want updates",
      "Research and order any equipment she may need: bed tray, pregnancy pillow, streaming services",
      "Attend all appointments  -  she may need assistance getting there",
    ],
    emotional:[
      "She may feel guilty for 'doing nothing'  -  remind her that keeping the baby safe IS doing something",
      "She may be bored, frustrated, anxious, or all three simultaneously",
      "Ask what she needs emotionally each day  -  it changes",
      "Do not make her feel like a burden by performing martyrdom about how much you are doing",
      "Find activities you can do together from her bedrest location",
    ],
    discussion:"What has been the hardest part of bedrest for each of you? What has helped? What is still missing?",
  },
  es:{title:"Apoyo en Reposo: Cuando Ella No Puede Levantarse",
    intro:"El reposo prescrito es uno de los desafíos más emocionalmente y prácticamente difíciles que una persona embarazada puede enfrentar. Tu rol durante el reposo es el rol de cuidado más concreto de todo el embarazo.",
    practical:[
      "Maneja toda la cocina, limpieza, lavandería y gestión del hogar",
      "Configura su estación de reposo: agua, bocadillos, control remoto, cargador de teléfono, medicamentos al alcance",
      "Coordina visitantes para que tenga compañía sin agotarse",
      "Maneja todas las comunicaciones con la familia que quiere actualizaciones",
      "Asiste a todas las citas  -  puede necesitar asistencia para llegar",
    ],
    emotional:[
      "Puede sentirse culpable por 'no hacer nada'  -  recuérdale que mantener al bebé seguro ES hacer algo",
      "Puede estar aburrida, frustrada, ansiosa, o las tres simultáneamente",
      "Pregunta qué necesita emocionalmente cada día  -  cambia",
      "No la hagas sentir como una carga realizando martirio sobre cuánto estás haciendo",
    ],
    discussion:"¿Qué ha sido lo más difícil del reposo para cada uno? ¿Qué ha ayudado? ¿Qué todavía falta?",
  },
  ht:{title:"Sipò Repo: Lè Li Pa Ka Leve",
    intro:"Repo preskri se youn nan konplikasyon ki plis defi emosyonèlman ak pratikman yon moun ansent ka fè fas. Wòl ou pandan repo se wòl swen ki plis konkrè nan tout gwosès la.",
    practical:[
      "Jere tout kwizin, netwayaj, lesiv, ak jestyon kay",
      "Mete estasyon repo li: dlo, goute, telekomand, chajè telefòn, medikaman touche",
      "Kòdone vizitè pou li gen konpayi san epwize",
      "Jere tout kominikasyon ak fanmiy ki vle nouvo",
      "Asiste tout randevou  -  li ka bezwen asistans pou rive la",
    ],
    emotional:[
      "Li ka santi koulpabilite pou 'pa fè anyen'  -  raple li kenbe bebe a an sekirite SE fè yon bagay",
      "Li ka annwi, fristire, enkyete, oswa twa an menm tan",
      "Mande kisa li bezwen emosyonèlman chak jou  -  li chanje",
      "Pa fè li santi kòm yon chaj lè ou pèfòme martirizasyon sou konbyen ou ap fè",
    ],
    discussion:"Ki sa ki te pi difisil pou chak youn sou repo? Ki sa ki te ede? Ki sa ki toujou manke?",
  },
  fr:{title:"Soutien au Repos: Quand Elle Ne Peut Pas Se Lever",
    intro:"Le repos prescrit est l'un des défis les plus émotionnellement et pratiquement difficiles qu'une personne enceinte puisse rencontrer. Votre rôle pendant le repos est le rôle de soins le plus concret de toute la grossesse.",
    practical:[
      "Gérez toute la cuisine, le nettoyage, la lessive et la gestion du foyer",
      "Installez sa station de repos: eau, collations, télécommande, chargeur, médicaments à portée",
      "Coordonnez les visiteurs pour qu'elle ait de la compagnie sans être épuisée",
      "Gérez toutes les communications avec la famille qui veut des nouvelles",
      "Assistez à tous les rendez-vous  -  elle peut avoir besoin d'aide pour y arriver",
    ],
    emotional:[
      "Elle peut se sentir coupable de 'ne rien faire'  -  rappelez-lui que garder le bébé en sécurité EST faire quelque chose",
      "Elle peut s'ennuyer, être frustrée, anxieuse, ou les trois simultanément",
      "Demandez ce dont elle a besoin émotionnellement chaque jour  -  cela change",
      "Ne la faites pas se sentir comme un fardeau en performant le martyre de tout ce que vous faites",
    ],
    discussion:"Qu'est-ce qui a été le plus difficile pour chacun de vous pendant le repos? Qu'est-ce qui a aidé? Qu'est-ce qui manque encore?",
  },
};

// Non-clinical interface labels. Clinical paragraphs and examples above are the existing guide copy.
const UI = {
  en: ["What she is experiencing","Your role","After birth","Reflect together","Warning signs - memorize these","Practical care","Emotional care","What to Say","What to Avoid","Her Grief","Your Grief","Background figures","Select language","Section","Light mode","Dark mode","Complications and Warning Signs Guide"],
  es: ["Lo que ella está viviendo","Tu papel","Después del parto","Reflexionen juntos","Señales de advertencia - memoriza estas","Cuidados prácticos","Apoyo emocional","Qué Decir","Qué Evitar","Su Duelo","Tu Duelo","Cifras de contexto","Seleccionar idioma","Sección","Modo claro","Modo oscuro","Guía de complicaciones y señales de advertencia"],
  fr: ["Ce qu’elle vit","Votre rôle","Après la naissance","Réfléchissez ensemble","Signes d'alerte - mémorisez-les","Soutien pratique","Soutien émotionnel","Quoi Dire","Ce qu'il Faut Éviter","Son Deuil","Votre Deuil","Chiffres de contexte","Choisir la langue","Section","Mode clair","Mode sombre","Guide des complications et des signes d’alerte"],
  ht: ["Sa l ap viv","Wòl ou","Apre akouchman","Reflechi ansanm","Siy avètisman - memorize sa yo","Swen pratik","Sipò emosyonèl","Kisa Pou Di","Kisa Pou Evite","Chagren Li","Chagren Ou","Chif pou bay kontèks","Chwazi lang","Seksyon","Mòd klè","Mòd fonse","Gid sou konplikasyon ak siy avètisman"],
};
const surface = "mb-20 min-w-0 space-y-5 rounded-3xl border border-slate-200 bg-white p-4 leading-relaxed text-slate-900 sm:p-6 lg:mb-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";
const control = "min-h-11 scroll-mb-64 rounded-lg border px-3 py-2 text-left text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:focus-visible:outline-cyan-300";
const quiet = "border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900";

function Block({icon: Icon, title, children, warning = false}) {
  return <section className={warning ? "space-y-3 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:bg-amber-950/30" : "space-y-2"}>
    <h4 className="flex items-center gap-2 text-base font-bold"><Icon aria-hidden="true" className="h-5 w-5 shrink-0"/>{title}</h4>
    {children}
  </section>;
}
function Points({items}) {
  return <ul className="max-w-prose list-disc space-y-2 pl-6 marker:text-slate-500">{items.map(item=><li key={item}>{item}</li>)}</ul>;
}
// Break only at approved sentence boundaries; do not paraphrase translated content.
function Reading({text, section, lang}) {
  const cues = {
    en: ["This guide addresses", "The goal is not", "For complications:", "For pregnancy loss:", "You are not expected"],
    es: ["Esta guía aborda", "El objetivo no", "Para complicaciones:", "Para la pérdida", "Encontrar apoyo"],
    fr: ["Ce guide aborde", "L'objectif n'est", "Pour les complications:", "Pour la perte", "Trouver du soutien"],
    ht: ["Gid sa a adrese", "Objektif la pa", "Pou konplikasyon:", "Pou pèt gwosès:", "Jwenn sipò"],
  }[lang];
  const cuts = (section===7 ? cues.slice(2) : [cues[section===6?1:0]])
    .map(cue=>text.indexOf(cue)).filter(i=>i>0);
  return <div className="max-w-prose space-y-4">{[0,...cuts].map((start,i)=>
    <p key={start} className={i===cuts.length && i>0 ? "border-l-2 border-cyan-600 pl-4 font-semibold dark:border-cyan-400" : undefined}>{text.slice(start,cuts[i]).trim()}</p>
  )}</div>;
}
function Reflection({ui, text}) {
  return <div className="border-t border-slate-200 pt-4 dark:border-slate-700"><Block icon={MessageCircle} title={ui[3]}><p className="max-w-prose">{text}</p></Block></div>;
}
function Loss({d, ui}) {
  const [choice, select] = useState(0);
  const panel = useId();
  return <>
    <p className="max-w-prose">{d.what}</p>
    <div className="flex flex-wrap gap-2">{ui.slice(7,11).map((label,i)=><button key={i} type="button" aria-controls={panel} aria-pressed={choice===i} onClick={()=>select(i)} className={control+" "+(choice===i?"border-cyan-700 bg-cyan-50 text-cyan-950 dark:border-cyan-400 dark:bg-cyan-950 dark:text-cyan-50":quiet)}>{choice===i&&<Check aria-hidden="true" className="mr-1 inline h-4 w-4"/>}{label}</button>)}</div>
    <section id={panel} aria-label={ui[7+choice]} className="border-l-2 border-slate-300 pl-4 dark:border-slate-600">
      {choice===0 ? <dl className="max-w-prose space-y-4">{d.what_to_say.map(item=><div key={item.say}><dt className="font-bold">{item.say}</dt><dd>{item.why}</dd></div>)}</dl> : <Points items={[d.avoid,d.her_grief,d.your_grief][choice-1]}/>}
    </section>
    <Block icon={HeartHandshake} title={ui[5]}><Points items={d.practical}/></Block>
    <Reflection ui={ui} text={d.discussion}/>
  </>;
}

const GENERIC_G8={
  en:{
    0:{text:"Most partner education assumes a smooth, uncomplicated pregnancy. But gestational diabetes, preeclampsia, preterm labor, bedrest, and pregnancy loss are far more common than most people know. This guide addresses the complications nobody wants to talk about  -  because knowing how to show up when things go wrong is one of the most important things a partner can do."},
    3:{title:"Preterm Labor and NICU Preparation",parts:["Preterm birth (before 37 weeks) affects approximately 1 in 10 pregnancies in the United States. A NICU stay is one of the most emotionally intense experiences new parents face.","Partners should know the signs of preterm labor  -  regular contractions before 37 weeks, pelvic pressure, low back pain, discharge changes, fluid leaking  -  and take them seriously.","If a NICU stay occurs: learn the staff names, ask questions at rounds, advocate for skin-to-skin as early as medically possible, take notes, and do not underestimate how much her mental health needs protecting in this period."]},
    6:{title:"High-Risk Mindset",text:"A high-risk pregnancy requires a partner who can stay calm when information is scary, advocate consistently, absorb information on behalf of both of you, and maintain hope without denying the reality. This is one of the most demanding emotional roles in parenthood. Give yourself permission to struggle. Get support for yourself. You cannot be her rock if you are drowning. The goal is not to be fearless. The goal is to be present and functional despite the fear."},
    7:{title:"Finding Support",text:"High-risk pregnancy and pregnancy loss both come with inadequate support systems. For complications: ask your provider specifically for a social worker referral, a maternal-fetal medicine specialist if not already involved, and support resources for partners. For pregnancy loss: The National Share Office (nationalshare.org), Still Standing Magazine, and local hospital grief programs serve both parents. You are not expected to navigate this without support. Finding it is not weakness. It is wisdom."},
  },
  es:{
    0:{text:"La mayoría de la educación para parejas asume un embarazo sin complicaciones. Pero la diabetes gestacional, la preeclampsia, el parto prematuro, el reposo y la pérdida del embarazo son mucho más comunes de lo que la mayoría de la gente sabe. Esta guía aborda las complicaciones de las que nadie quiere hablar."},
    3:{title:"Parto Prematuro y Preparación para la UCIN",parts:["El parto prematuro afecta aproximadamente a 1 de cada 10 embarazos.","Los signos de trabajo de parto prematuro incluyen contracciones regulares antes de las 37 semanas, presión pélvica, dolor de espalda baja y cambios en las secreciones.","Si ocurre una estadía en la UCIN: aprende los nombres del personal, haz preguntas en las rondas, aboga por el método canguro lo antes posible médicamente."]},
    6:{title:"Mentalidad de Alto Riesgo",text:"Un embarazo de alto riesgo requiere una pareja que pueda mantenerse tranquila cuando la información es aterradora, abogar consistentemente y mantener la esperanza sin negar la realidad. El objetivo no es ser valiente. El objetivo es estar presente y funcional a pesar del miedo."},
    7:{title:"Encontrar Apoyo",text:"El embarazo de alto riesgo y la pérdida del embarazo vienen con sistemas de apoyo inadecuados. Para complicaciones: pide a tu proveedor una derivación a trabajo social. Para la pérdida del embarazo: The National Share Office (nationalshare.org) sirve a ambos padres. Encontrar apoyo no es debilidad. Es sabiduría."},
  },
  ht:{
    0:{text:"Pifò edikasyon patnè sipoze yon gwosès san konplikasyon. Men dyabèt gwosès, preyeklampsi, travay prematire, repo, ak pèt gwosès pi kouran pase pifò moun konnen. Gid sa a adrese konplikasyon pèsòn pa vle pale sou yo."},
    3:{title:"Travay Prematire ak Preparasyon UCIN",parts:["Akouchman prematire afekte anviwon 1 nan 10 gwosès.","Siy travay prematire enkli kontraksiyon regilye anvan 37 semèn, presyon pelvik, doulè do ba, ak chanjman secresyon.","Si yon séjou UCIN rive: aprann non anplwaye yo, poze kesyon nan wòn, defann metòd kangourou pi bonè posib medikal."]},
    6:{title:"Mantal Gwo Risk",text:"Yon gwosès gwo risk mande yon patnè ki ka rete trankil lè enfòmasyon pè, defann konsistaman, epi kenbe espwa san nye reyalite. Objektif la pa pou san pè. Objektif la se prezan ak fonksyonèl malgre pè a."},
    7:{title:"Jwenn Sipò",text:"Gwosès gwo risk ak pèt gwosès vini ak sistèm sipò ki pa ase. Pou konplikasyon: mande pwofesyonèl ou yon referans travay sosyal. Pou pèt gwosès: The National Share Office (nationalshare.org) sèvi tou de paran. Jwenn sipò pa feblès. Se sajès."},
  },
  fr:{
    0:{text:"La plupart de l'éducation des partenaires suppose une grossesse sans complications. Mais le diabète gestationnel, la prééclampsie, le travail prématuré, le repos au lit et la perte de grossesse sont beaucoup plus courants que la plupart des gens ne le savent. Ce guide aborde les complications dont personne ne veut parler."},
    3:{title:"Travail Prématuré et Préparation à l'USIN",parts:["La naissance prématurée affecte environ 1 grossesse sur 10.","Les signes de travail prématuré comprennent des contractions régulières avant 37 semaines, une pression pelvienne, des douleurs lombaires et des changements de pertes.","Si un séjour en USIN survient: apprenez les noms du personnel, posez des questions lors des visites, défendez le peau-à-peau dès que médicalement possible."]},
    6:{title:"État d'Esprit Haut Risque",text:"Une grossesse à haut risque nécessite un partenaire capable de rester calme quand l'information fait peur, de défendre constamment et de maintenir l'espoir sans nier la réalité. L'objectif n'est pas d'être sans peur. L'objectif est d'être présent et fonctionnel malgré la peur."},
    7:{title:"Trouver du Soutien",text:"La grossesse à haut risque et la perte de grossesse viennent avec des systèmes de soutien inadéquats. Pour les complications: demandez à votre prestataire une référence en travail social. Pour la perte de grossesse: The National Share Office (nationalshare.org) sert les deux parents. Trouver du soutien n'est pas une faiblesse. C'est de la sagesse."},
  },
};

export default function PartnerComplicationsGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }){
  const [lang,setLang]=useState(language);
  useEffect(() => setLang(language), [language]);
  const changeLanguage = (event) => {
    const nextLanguage = event.currentTarget.value;
    setLang(nextLanguage);
    onLanguageChange(nextLanguage);
  };
  const [section,setSection]=useState(activeSection);
  useEffect(()=>setSection(activeSection),[activeSection]);
  const [dark,setDark]=usePartnerGuideTheme(darkMode,onToggleTheme);
  const navLabels=NAV[lang];
  useEffect(()=>onSectionLabelsChange?.(navLabels),[navLabels,onSectionLabelsChange]);
  const ui=UI[lang];
  const g=GENERIC_G8[lang];
  const kpis=[
    {value:"6-9%",label:lang==="en"?"PREGNANCIES GET GD":lang==="es"?"EMBARAZOS CON DG":lang==="ht"?"GWOSÈS GEN DG":"GROSSESSES ONT DG"},
    {value:"5-8%",label:lang==="en"?"PREECLAMPSIA RATE":lang==="es"?"TASA DE PREECLAMPSIA":lang==="ht"?"TO PREYEKLAMPSI":"TAUX DE PRÉÉCLAMPSIE"},
    {value:({en:"1 in 4",es:"1 de cada 4",fr:"1 sur 4",ht:"1 sou 4"})[lang],label:lang==="en"?"PREGNANCIES END IN LOSS":lang==="es"?"EMBARAZOS TERMINAN EN PÉRDIDA":lang==="ht"?"GWOSÈS FIN NAN PÈT":"GROSSESSES FINISSENT EN PERTE"},
    {value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES"},
  ];
  function renderChapter() {
    if (section === 3) {
    const labels = {
      en: ["What to know", "Signs to take seriously", "How you can help", "Ask the care team", "When can we join rounds and ask our questions?", "Background figures", "1 in 4"],
      es: ["Qué saber", "Señales que hay que tomar en serio", "Cómo puedes ayudar", "Pregunta al equipo de atención", "¿Cuándo podemos participar en las rondas y hacer nuestras preguntas?", "Cifras de contexto", "1 de cada 4"],
      fr: ["À savoir", "Signes à prendre au sérieux", "Comment aider", "À demander à l’équipe soignante", "Quand pouvons-nous assister à la visite et poser nos questions ?", "Chiffres de contexte", "1 sur 4"],
      ht: ["Sa pou w konnen", "Siy pou w pran oserye", "Kijan ou ka ede", "Mande ekip swen an", "Kilè nou ka patisipe nan vizit ekip la epi poze kesyon nou yo?", "Chif pou bay kontèks", "1 sou 4"],
    }[lang];
    return <article lang={lang} data-complication-section={section} data-nicu-chapter="" className={surface}>
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,32%)]">
        <h3 className="text-2xl font-bold leading-tight">{g[3].title}</h3>
        <img src="/assets/nicu-care-team.jpg" width="880" height="495" alt="" className="w-full max-w-56 rounded-2xl sm:justify-self-end" />
      </div>
      {g[3].parts.map((paragraph,index)=>{
        const Icon=[BookOpen,ShieldAlert,HeartHandshake][index];
        return <section key={index} className={index===1?"rounded-xl border-l-4 border-amber-500 bg-amber-50 p-3 dark:bg-amber-950/30":""}>
          <h4 className="flex items-center gap-2 text-base font-bold"><Icon aria-hidden="true" size={18}/>{labels[index]}</h4>
          <p className="mt-1 max-w-prose text-base leading-relaxed">{paragraph}</p>
        </section>;
      })}
      <section><h4 className="flex items-center gap-2 font-bold"><MessageCircle aria-hidden="true" size={18}/>{labels[3]}</h4><p className="mt-1 max-w-prose leading-relaxed">{labels[4]}</p></section>
      <details className="border-t border-slate-300 dark:border-slate-600"><summary className="min-h-12 scroll-mb-64 cursor-pointer py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600">{labels[5]}</summary>
        <dl className="space-y-1 pb-2">{kpis.slice(0,3).map((k,i)=><div key={k.label} className="flex flex-wrap items-baseline gap-2"><dt className="text-sm">{k.label}</dt><dd className="font-semibold">{i===2?labels[6]:k.value}</dd></div>)}</dl>
      </details>
    </article>;
  }
    const d = ({1: COMPLICATIONS.gd, 2: COMPLICATIONS.preeclampsia, 4: BEDREST, 5: COMPLICATIONS.loss})[section]?.[lang];
    return <article lang={lang} data-complication-section={section} className={surface}>
      <h3 className="max-w-prose text-2xl font-bold leading-tight">{d?.title || navLabels[section]}</h3>
      {g[section] && <Reading text={g[section].text} section={section} lang={lang}/>}
      {section===1 && <>
        <p className="max-w-prose">{d.what}</p>
        <Block icon={ClipboardList} title={ui[0]}><Points items={d.her_experience}/></Block>
        <Block icon={HeartHandshake} title={ui[1]}><dl className="max-w-prose space-y-4">{d.your_role.map(item=><div key={item.action}><dt className="font-bold">{item.action}</dt><dd>{item.detail}</dd></div>)}</dl></Block>
        <Block icon={BookOpen} title={ui[2]}><p className="max-w-prose">{d.after}</p></Block>
        <Reflection ui={ui} text={d.discussion}/>
      </>}
      {section===2 && <>
        <p className="max-w-prose">{d.what}</p>
        <Block warning icon={ShieldAlert} title={ui[4]}><Points items={d.warning_signs}/><p className="max-w-prose font-bold">{d.critical}</p></Block>
        <Block icon={HeartHandshake} title={ui[1]}><Points items={d.your_role}/></Block>
        <Reflection ui={ui} text={d.discussion}/>
      </>}
      {section===4 && <>
        <p className="max-w-prose">{d.intro}</p>
        <Block icon={House} title={ui[5]}><Points items={d.practical}/></Block>
        <Block icon={Users} title={ui[6]}><Points items={d.emotional}/></Block>
        <Reflection ui={ui} text={d.discussion}/>
      </>}
      {section===5 && <Loss ui={ui} d={d}/>}
      <details key={section} className="border-t border-slate-200 dark:border-slate-700"><summary className="min-h-12 scroll-mb-64 cursor-pointer py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600">{ui[11]}</summary>
        <dl className="space-y-1 pb-2">{kpis.map(k=><div key={k.label} className="flex flex-wrap items-baseline gap-2"><dt className="text-sm">{k.label}</dt><dd className="font-semibold">{k.value}</dd></div>)}</dl>
      </details>
    </article>;
  }
  if (embedded) return <div data-no-translate="true">{renderChapter()}</div>;
  const ThemeIcon = dark ? Sun : Moon;
  return <div lang={lang} data-no-translate="true" data-theme={dark?"dark":"light"} className="min-h-screen bg-slate-50 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <div className="mx-auto max-w-4xl space-y-4">
      <header className="space-y-3"><p>Dieudonne Partner Hub</p><h1 className="text-3xl font-bold">{ui[16]}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={control+" "+quiet} onClick={()=>setDark(!dark)}><ThemeIcon aria-hidden="true" className="mr-2 inline h-4 w-4"/>{dark?ui[14]:ui[15]}</button>
          <select aria-label={ui[12]} className={control+" "+quiet} value={lang} onChange={changeLanguage}>{LANGS.map(([code,label])=><option key={code} value={code}>{label}</option>)}</select>
          <select aria-label={ui[13]} className={control+" "+quiet+" max-w-full"} value={section} onChange={e=>setSection(Number(e.target.value))}>{navLabels.map((label,i)=><option key={label} value={i}>{i+1}/8 · {label}</option>)}</select>
        </div>
      </header>
      {renderChapter()}
      <nav aria-label={ui[13]} className="flex flex-wrap justify-between gap-2">
        {section>0 && <button className={control+" "+quiet} type="button" onClick={()=>setSection(section-1)}><ArrowLeft aria-hidden="true" className="mr-1 inline h-4 w-4"/>{navLabels[section-1]}</button>}
        {section<7 && <button className={control+" "+quiet+" ml-auto"} type="button" onClick={()=>setSection(section+1)}>{navLabels[section+1]}<ArrowRight aria-hidden="true" className="ml-1 inline h-4 w-4"/></button>}
      </nav>
      <footer className="text-sm">Dieudonne Partner Hub · Created by and Researched by Chery Talent Management Agency</footer>
    </div>
  </div>;
}
