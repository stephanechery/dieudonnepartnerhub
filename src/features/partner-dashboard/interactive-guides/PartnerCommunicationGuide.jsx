import React, { useEffect, useId, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ClipboardList, Handshake, HeartHandshake, MessageCircle, MessagesSquare, Moon, Quote, Sprout, Sun } from "lucide-react";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["Why Talk Now","Birth Preferences","Parenting Values","Managing Fear Together","Hard Conversations","What NOT to Say","Staying Connected","Discussion Starters"],
  es:["Por Qué Hablar Ahora","Preferencias del Parto","Valores de Crianza","Manejar el Miedo Juntos","Conversaciones Difíciles","Qué NO Decir","Mantenerse Conectados","Iniciadores de Discusión"],
  ht:["Poukisa Pale Kounye a","Preferans Akouchman","Valè Patènaj","Jere Pè Ansanm","Konvèsasyon Difisil","Kisa POU PA Di","Rete Konekte","Kòmansè Diskisyon"],
  fr:["Pourquoi Parler Maintenant","Préférences d'Accouchement","Valeurs Parentales","Gérer la Peur Ensemble","Conversations Difficiles","Ce qu'il ne Faut PAS Dire","Rester Connectés","Amorces de Discussion"],
};
const BIRTH_PREFS = {
  en:{
    title:"Birth Preferences: The Conversation That Cannot Wait",
    intro:"A birth plan helps her share what matters to her with the care team. Ask what she wants and how she would like you to help.",
    topics:[
      {topic:"Pain management",questions:["Does she want to try unmedicated birth?","If so, at what point is she open to reconsidering?","What comfort measures does she want tried first?","What words does she want you to use if she asks for an epidural mid-labor?"]},
      {topic:"Interventions",questions:["How does she feel about induction if offered?","What is her preference about breaking her water artificially?","Under what conditions would she want a cesarean discussed?","What does she want to know before consenting to anything?"]},
      {topic:"Support in the room",questions:["Who does she want in the room?","Who does she NOT want?","Does she want photos taken? Video?","At what point does she want visitors after birth?"]},
      {topic:"Immediate after birth",questions:["Does she want delayed cord clamping?","Who cuts the cord?","Skin-to-skin immediately  -  for how long?","When does she want the baby bathed and weighed?"]},
    ],
    your_job:"Give her time to speak. If her preferences change, follow her lead. Offer to speak on her behalf only if she asks you to.",
    discussion:"Have you talked through her plan together? What would she like to clarify? If the care team suggests something outside the plan, what would she like to ask? How can you give her room to answer for herself?",
  },
  es:{
    title:"Preferencias del Parto: La Conversación que No Puede Esperar",
    intro:"El plan de parto le permite compartir con el equipo de salud lo que le importa. Pregúntale qué quiere y cómo le gustaría que la apoyaras.",
    topics:[
      {topic:"Manejo del dolor",questions:["¿Quiere intentar un parto sin medicación?","Si es así, ¿en qué punto está abierta a reconsiderar?","¿Qué medidas de confort quiere que se intenten primero?","¿Qué palabras quiere que uses si pide una epidural durante el parto?"]},
      {topic:"Intervenciones",questions:["¿Cómo se siente con respecto a la inducción si se ofrece?","¿Cuál es su preferencia sobre la ruptura artificial de aguas?","¿Bajo qué condiciones querría que se discutiera una cesárea?","¿Qué quiere saber antes de dar su consentimiento?"]},
      {topic:"Apoyo en la sala",questions:["¿A quién quiere en la sala?","¿A quién NO quiere?","¿Quiere que se tomen fotos? ¿Video?","¿Cuándo quiere visitas después del parto?"]},
      {topic:"Inmediatamente después del parto",questions:["¿Quiere el pinzamiento tardío del cordón?","¿Quién corta el cordón?","¿Piel con piel inmediatamente  -  por cuánto tiempo?","¿Cuándo quiere que bañen y pesen al bebé?"]},
    ],
    your_job:"Dale tiempo para hablar. Si cambian sus preferencias, sigue lo que ella decida. Ofrécete a hablar en su nombre solo si ella te lo pide.",
    discussion:"¿Han hablado juntos de su plan? ¿Qué le gustaría aclarar? Si el equipo de salud propone algo que no está en el plan, ¿qué le gustaría preguntar? ¿Cómo puedes darle espacio para que responda ella misma?",
  },
  ht:{
    title:"Preferans Akouchman: Konvèsasyon Ki Pa Ka Tann",
    intro:"Plan akouchman an ede l fè ekip swen an konnen sa ki enpòtan pou li. Mande l sa li vle ak ki jan li ta renmen ou ede l.",
    topics:[
      {topic:"Jestyon doulè",questions:["Eske li vle eseye akouchman san medikaman?","Si wi, nan ki pwen li ouvè pou rekonsidere?","Ki mezi konfò li vle eseye an premye?","Ki mo li vle ou itilize si li mande yon epidural pandan tranche a?"]},
      {topic:"Entèvansyon",questions:["Ki sa li panse si ekip swen an pwopoze pou yo pwovoke tranche a?","Ki preferans li sou kase dlo atifisyèlman?","Anba ki kondisyon li ta vle yon sezaryèn diskite?","Ki sa li vle konnen anvan li bay konsantman li pou nenpòt pwosedi?"]},
      {topic:"Sipò nan chanm nan",questions:["Ki moun li vle nan chanm nan?","Ki moun li PA vle?","Eske li vle foto pran? Videyo?","Ki lè li vle vizitè apre akouchman?"]},
      {topic:"Imedyatman apre akouchman",questions:["Èske li vle yo tann anvan yo mete pens sou kòd lonbrit la?","Ki moun ki koupe kòdon an?","Po-a-po imedyatman  -  pou konbyen tan?","Ki lè li vle yo benyen tibebe a epi peze l?"]},
    ],
    your_job:"Ba l tan pou l pale. Si l chanje lide, respekte sa li vle kounye a. Pa pale nan non li sof si se li menm ki mande w fè sa.",
    discussion:"Èske nou pale ansanm sou plan li a? Ki sa li ta renmen klarifye? Si ekip swen an pwopoze yon bagay ki pa nan plan an, ki kesyon li ta renmen poze? Ki jan ou ka ba l tan pou l reponn pou tèt li?",
  },
  fr:{
    title:"Préférences d'Accouchement: La Conversation qui Ne Peut Pas Attendre",
    intro:"Le projet de naissance lui permet de dire à l’équipe soignante ce qui compte pour elle. Demandez-lui ce qu’elle souhaite et comment elle aimerait que vous l’aidiez.",
    topics:[
      {topic:"Gestion de la douleur",questions:["Veut-elle essayer un accouchement sans médicaments?","Si oui, à quel moment est-elle ouverte à reconsidérer?","Quelles mesures de confort veut-elle essayer en premier?","Quels mots veut-elle que vous utilisiez si elle demande une péridurale pendant le travail ?"]},
      {topic:"Interventions",questions:["Comment se sent-elle à l'égard du déclenchement si proposé?","Quelle est sa préférence concernant la rupture artificielle des membranes?","Dans quelles conditions voudrait-elle discuter d'une césarienne?","Que souhaite-t-elle savoir avant de donner son consentement ?"]},
      {topic:"Soutien dans la salle",questions:["Qui veut-elle dans la salle?","Qui ne veut-elle PAS?","Veut-elle des photos prises? Vidéo?","Quand veut-elle des visiteurs après la naissance?"]},
      {topic:"Immédiatement après la naissance",questions:["Veut-elle un clampage tardif du cordon?","Qui coupe le cordon?","Peau-à-peau immédiatement  -  pendant combien de temps?","Quand souhaite-t-elle que le bébé soit baigné et pesé ?"]},
    ],
    your_job:"Laissez-lui le temps de parler. Si ses préférences changent, suivez son choix. Ne proposez de parler en son nom que si elle vous le demande.",
    discussion:"Avez-vous discuté ensemble de son projet de naissance ? Que souhaite-t-elle clarifier ? Si l’équipe propose quelque chose qui n’était pas prévu, que voudrait-elle demander ? Comment pouvez-vous lui laisser le temps de répondre elle-même ?",
  },
};

const FEAR = {
  en:{
    title:"Managing Fear Together",
    intro:"Fear during pregnancy is normal  -  for her and for you. The mistake is managing fear alone or pretending it does not exist. Shared fear is lighter. Named fear is less powerful. Here is how to create a space where both of you can be honest.",
    her_fears:["That something will go wrong with the birth","That she will be a bad mother","That the baby will not be healthy","That her body will not work the way it should","That she will lose herself in motherhood","That you will not show up the way she needs"],
    your_fears:["That something will go wrong and you will be helpless","That she will be in pain you cannot fix","That you will not know what to do","That you will not be a good father","That your relationship will not survive the change","That you are not ready financially or emotionally"],
    how:[
      {action:"Name your fears out loud to each other",detail:"Not to solve them. Just to say them. 'I am scared that I will freeze in the room.' 'I am scared you will feel alone.' Say it. Hear it. Do not rush to fix."},
      {action:"Do not compete for who has it harder",detail:"Her fear and your fear are both real. This is not a hierarchy. Acknowledging your fear does not minimize hers."},
      {action:"Ask: What would help you feel less scared?",detail:"For her the answer might be more information, a practice run, a conversation with a doula, or just being held. For you it might be reading or watching or asking questions. Find out."},
      {action:"Let preparation be your answer to fear",detail:"You cannot eliminate fear but you can reduce it. Preparation reduces anxiety for both of you. Read. Attend. Practice. Ask."},
    ],
    discussion:"What are you most afraid of? Have you told her? What is she most afraid of that you think you can actually help with?",
  },
  es:{
    title:"Manejar el Miedo Juntos",
    intro:"El miedo durante el embarazo es normal  -  para ella y para ti. El error es manejarlo solo o fingir que no existe. El miedo compartido es más ligero. El miedo nombrado es menos poderoso.",
    her_fears:["Que algo salga mal con el parto","Que sea una mala madre","Que el bebé no esté sano","Que su cuerpo no funcione como debería","Que se pierda a sí misma en la maternidad","Que no estés a su lado como ella necesita"],
    your_fears:["Que algo salga mal y no puedas hacer nada","Que esté en dolor que no puedas arreglar","Que no sepas qué hacer","Que no seas un buen padre","Que tu relación no sobreviva el cambio","Que no estés listo financiera o emocionalmente"],
    how:[
      {action:"Nombra tus miedos en voz alta el uno al otro",detail:"No para resolverlos. Solo para decirlos. ‘Me da miedo quedarme paralizado en la sala’. ‘Me da miedo que te sientas sola’. Dilo en voz alta. Escúchala. No te apresures a arreglar."},
      {action:"No compitas por quién lo tiene más difícil",detail:"Su miedo y tu miedo son ambos reales. No se trata de ver quién tiene más miedo. Reconocer tu miedo no le quita importancia al suyo."},
      {action:"Pregunta: ¿Qué te ayudaría a sentir menos miedo?",detail:"A ella podría ayudarle tener más información, ensayar, hablar con una doula o recibir un abrazo. A ti podría ayudarte leer, ver un video o hacer preguntas. Pregúntale qué le serviría."},
      {action:"Deja que la preparación sea tu respuesta al miedo",detail:"No puedes eliminar el miedo, pero sí reducirlo. Prepararse puede ayudarles a ambos. Lee, asiste, practica y haz preguntas."},
    ],
    discussion:"¿A qué tienes más miedo? ¿Se lo has dicho? De las cosas que más miedo le dan a ella, ¿con cuál crees que podrías ayudarla?",
  },
  ht:{
    title:"Jere Pè Ansanm",
    intro:"Pè pandan gwosès nòmal  -  pou li ak pou ou. Erè a se jere li poukont ou oswa pretann li pa egziste. Pè pataje pi lejè. Pè nome mwens pwisan.",
    her_fears:["Ke yon bagay pral mal nan akouchman an","Ke li pral yon move manman","Ke bebe a pa pral an sante","Ke kò li pa pral travay jan li ta dwe","Ke li pral pèdi tèt li nan matènite","Ke ou pa pral parèt jan li bezwen"],
    your_fears:["Ke yon bagay pral mal ak ou san pouvwa","Ke li pral nan doulè ou pa ka regle","Ke ou pa pral konnen kisa pou fè","Ke ou pa pral yon bon papa","Ke relasyon ou yo pa pral siviv chanjman an","Ke ou pa prèt finansyèlman oswa emosyonèlman"],
    how:[
      {action:"Di youn lòt sa ki fè nou pè",detail:"Pa pou rezoud yo. Jis pou di yo. ‘Mwen pè mwen p ap konnen sa pou m fè nan sal akouchman an.’ ‘Mwen pè pou w pa santi w poukont ou.’ Pale epi koute. Pa prese chèche yon solisyon."},
      {action:"Pa konpete pou ki moun ki gen li pi difisil",detail:"Pè li ak pè ou de vrè. Youn pa pi enpòtan pase lòt. Lè w rekonèt pè pa w, sa pa fè pè pa li mwens enpòtan."},
      {action:"Mande: Kisa ki ta ede ou santi mwens pè?",detail:"Petèt li bezwen plis enfòmasyon, yon repetisyon, yon ti pale ak yon doula oswa yon akolad. Pou ou menm, li ka itil pou w li, gade yon videyo oswa poze kesyon. Mande l sa ki ta ede l."},
      {action:"Kite preparasyon se repons ou pou pè",detail:"Ou pa ka fè pè a disparèt nèt, men preparasyon ka ede nou toude santi nou mwens enkyè. Li, patisipe, fè pratik epi poze kesyon."},
    ],
    discussion:"Ki sa ki fè w plis pè? Èske w deja di l sa? Pami bagay ki fè l plis pè yo, pou kiyès ou panse ou ta ka ede l?",
  },
  fr:{
    title:"Gérer la Peur Ensemble",
    intro:"La peur pendant la grossesse est normale  -  pour elle et pour vous. L'erreur est de la gérer seul ou de prétendre qu'elle n'existe pas. La peur partagée est plus légère. La peur nommée est moins puissante.",
    her_fears:["Que quelque chose se passe mal pendant l'accouchement","Qu'elle sera une mauvaise mère","Que le bébé ne sera pas en bonne santé","Que son corps ne fonctionnera pas comme il le devrait","Qu'elle se perdra dans la maternité","Que vous n'apparaîtrez pas de la façon dont elle a besoin"],
    your_fears:["Que quelque chose se passe mal et que vous soyez impuissant","Qu'elle souffre d'une douleur que vous ne pouvez pas corriger","Que vous ne sachiez pas quoi faire","Que vous ne soyez pas un bon père","Que votre relation ne survive pas au changement","Que vous ne soyez pas prêt financièrement ou émotionnellement"],
    how:[
      {action:"Nommez vos peurs à voix haute l'un à l'autre",detail:"Pas pour les résoudre. Juste pour les dire. « J’ai peur de rester figé en salle de naissance. » « J’ai peur que tu te sentes seule. » Dites-le. Entendez-le. Ne vous précipitez pas à corriger."},
      {action:"Ne rivalisez pas pour savoir qui a le plus difficile",detail:"Sa peur et votre peur sont toutes les deux réelles. Il n’y a pas de hiérarchie. Reconnaître votre peur ne diminue pas la sienne."},
      {action:"Demandez: Qu'est-ce qui vous aiderait à avoir moins peur?",detail:"Elle aimerait peut-être en savoir plus, répéter la situation, parler à une doula ou simplement être prise dans les bras. De votre côté, lire, regarder une vidéo ou poser des questions pourrait vous aider. Demandez-lui ce qui lui ferait du bien."},
      {action:"Laissez la préparation être votre réponse à la peur",detail:"Vous ne pouvez pas faire disparaître la peur, mais vous préparer peut vous aider tous les deux à vous sentir moins anxieux. Lisez, participez, exercez-vous et posez des questions."},
    ],
    discussion:"De quoi avez-vous le plus peur? Le lui avez-vous dit? Parmi ses plus grandes craintes, laquelle pensez-vous pouvoir l’aider à affronter ?",
  },
};

const NOT_SAY = {
  en:[
    {say:"You're so big now.",why:"She knows. This is not a compliment regardless of how it is meant."},
    {say:"My mom did it fine without all this.",why:"Dismisses her experience and positions you against her care choices."},
    {say:"Are you sure you should be eating that?",why:"Her provider is managing her nutrition. You are not."},
    {say:"You just need to relax.",why:"Not actionable. Creates shame. Never helpful."},
    {say:"When do you think you'll feel normal again?",why:"Puts a timeline on recovery that she cannot control."},
    {say:"I'm tired too.",why:"In the first weeks postpartum especially, this comparison is not helpful even if true."},
    {say:"Other babies sleep through the night at this age.",why:"Every baby is different. This adds pressure and implies failure."},
    {say:"Do you think it could be postpartum depression?",why:"If you genuinely think this, the right path is to gently encourage her to call her provider  -  not to diagnose her yourself in a moment of frustration."},
    {say:"What do you do all day?",why:"She is keeping a human alive. The answer to this question is always more than you realize."},
    {say:"I can't wait for things to go back to normal.",why:"This signals that her current state is a problem to be managed rather than a season to walk through together."},
  ],
  es:[
    {say:"Qué grande estás.",why:"Ella lo sabe. Esto no es un cumplido sin importar cómo se intente."},
    {say:"Mi mamá lo hizo bien sin todo esto.",why:"Descarta su experiencia y te posiciona contra sus elecciones de cuidado."},
    {say:"¿Estás segura de que deberías comer eso?",why:"Su proveedor está gestionando su nutrición. Tú no."},
    {say:"Solo necesitas relajarte.",why:"No es accionable. Crea vergüenza. Nunca es útil."},
    {say:"¿Cuándo crees que te sentirás normal de nuevo?",why:"Pone un plazo en la recuperación que ella no puede controlar."},
    {say:"Yo también estoy cansado.",why:"En las primeras semanas postparto especialmente, esta comparación no ayuda, aunque tú también estés cansado."},
    {say:"Otros bebés duermen toda la noche a esta edad.",why:"Cada bebé es diferente. Esto añade presión e implica fracaso."},
    {say:"¿Crees que podría ser depresión posparto?",why:"Si de verdad te preocupa, anímala con cariño a llamar a su profesional de salud. No intentes diagnosticarla en un momento de frustración."},
    {say:"¿Qué haces todo el día?",why:"Está cuidando de un ser humano para que siga con vida. Hace más de lo que te imaginas."},
    {say:"No puedo esperar a que las cosas vuelvan a la normalidad.",why:"Esto señala que ves lo que está viviendo como un problema que hay que resolver, en vez de una etapa que pueden atravesar juntos."},
  ],
  ht:[
    {say:"Ou gwo anpil kounye a.",why:"Li konnen. Sa a pa yon konpliman kèlkeswa jan sa vle di."},
    {say:"Manman m te fè li an fòm san tout bagay sa yo.",why:"Rejte eksperyans li epi pozisyone ou kont chwa swen li."},
    {say:"Ou sèten ou ta dwe manje sa?",why:"Pwofesyonèl li jere nitrisyon li. Ou pa."},
    {say:"Ou jis bezwen detann.",why:"Sa pa di l sa li ka fè. Sa ka fè l wont. Sa pa ede l."},
    {say:"Konbyen tan ou panse ou pral santi nòmal ankò?",why:"Mete yon délai sou rekiperasyon li pa ka kontwole."},
    {say:"Mwen fatige tou.",why:"Nan premye semèn apre akouchman espesyalman, konparezon sa a pa ede l, menm si ou fatige toutbon."},
    {say:"Lòt bebe dòmi tout lannuit nan laj sa a.",why:"Chak bebe diferan. Sa ajoute presyon epi enplike echèk."},
    {say:"Èske w panse se ka depresyon apre akouchman?",why:"Si sa vrèman enkyete w, ankouraje l avèk dousè pou l rele yon pwofesyonèl k ap pran swen li. Pa eseye fè dyagnostik la ou menm lè w santi w fristre."},
    {say:"Kisa ou fè tout jounen?",why:"Li ap kenbe yon moun alavi. Repons lan toujou plis pase ou reyalize."},
    {say:"Mwen pa ka tann pou bagay yo tounen nòmal.",why:"Sa fè l santi ou wè sa l ap viv la tankou yon pwoblèm pou regle, olye yon peryòd nou ka travèse ansanm."},
  ],
  fr:[
    {say:"Qu’est-ce que tu as grossi !",why:"Elle le sait. Ce n'est pas un compliment peu importe comment c'est voulu."},
    {say:"Ma mère s'en est bien sortie sans tout ça.",why:"Cela rejette son expérience et vous positionne contre ses choix de soins."},
    {say:"Tu es sûre que tu devrais manger ça?",why:"Son prestataire gère sa nutrition. Pas vous."},
    {say:"Tu as juste besoin de te détendre.",why:"Pas réalisable. Crée de la honte. Jamais utile."},
    {say:"Quand penses-tu que tu te sentiras normale à nouveau?",why:"Impose un délai sur la récupération qu'elle ne peut pas contrôler."},
    {say:"Moi aussi je suis fatigué.",why:"Surtout dans les premières semaines post-partum, cette comparaison n’aide pas, même si vous êtes effectivement fatigué."},
    {say:"Les autres bébés dorment toute la nuit à cet âge.",why:"Chaque bébé est différent. Cela ajoute de la pression et laisse entendre qu’elle a échoué."},
    {say:"Tu crois que ça pourrait être une dépression post-partum ?",why:"Si cela vous inquiète vraiment, encouragez-la avec douceur à appeler un professionnel de santé qui la suit. N’essayez pas de poser vous-même un diagnostic dans un moment de frustration."},
    {say:"Qu'est-ce que tu fais toute la journée?",why:"Elle veille sur un être humain pour le garder en vie. Elle en fait plus que vous ne l’imaginez."},
    {say:"J'ai hâte que les choses reviennent à la normale.",why:"Cela signale que vous voyez ce qu’elle vit comme un problème à régler plutôt qu’une période à traverser ensemble."},
  ],
};

const GENERIC_DATA={
  en:{
    0:{text:"The conversations that happen during pregnancy shape the birth experience and the early parenting relationship. Partners who wait until labor to communicate preferences, fears, and expectations arrive unprepared. Start the hard conversations now  -  not because it is comfortable, but because it becomes significantly harder later."},
    2:{title:"Parenting Values",text:"What values do you want to raise this child with? How will you handle discipline  -  and what does discipline even mean to you both? What role will your families of origin play? What are your non-negotiables? These conversations do not need to be resolved in one sitting. They need to begin. Couples who discover they have fundamentally different values at month six postpartum have missed a significant window."},
    5:{title:"Hard Conversations",text:"The hardest conversations during pregnancy are often about finances, division of labor, and what happens to the relationship. How are you splitting parental leave? Who handles what at night? What is the plan if she develops postpartum depression? These are not romantic conversations. They are necessary ones. The couples who have them early weather the transition better."},
    6:{title:"Staying Connected",text:"Pregnancy and new parenthood put enormous strain on the relationship. Date nights, uninterrupted conversation, physical affection, and laughter require intentional investment. You do not stay connected by accident. Schedule the time. Ask her what connection feels like for her right now. Do not assume it looks the same as before pregnancy."},
    7:{title:"Discussion Starters",text:"Try these: What are you most excited about? What are you most afraid of? What do you wish I would do more of? What do you wish I would stop doing? What does support feel like to you right now? What would make you feel more ready? What do you need from me this week specifically?"},
  },
  es:{
    0:{text:"Las conversaciones que ocurren durante el embarazo dan forma a la experiencia del parto y la relación de crianza temprana. Comienza las conversaciones difíciles ahora  -  no porque sea cómodo, sino porque se vuelve significativamente más difícil después."},
    2:{title:"Valores de Crianza",text:"¿Qué valores quieres criar en este niño? ¿Cómo manejarás la disciplina? ¿Qué significa la disciplina para cada uno? ¿Qué papel jugarán sus familias de origen? ¿Qué cosas son irrenunciables para cada uno? Las parejas que descubren que tienen valores fundamentalmente diferentes en el mes seis postparto han perdido una ventana significativa."},
    5:{title:"Conversaciones Difíciles",text:"Las conversaciones más difíciles durante el embarazo a menudo son sobre finanzas, división del trabajo doméstico y lo que le pasa a la relación. ¿Cómo dividen la licencia parental? ¿Quién se encarga de qué por la noche? ¿Qué plan tienen si ella presenta depresión posparto? Las parejas que las tienen temprano navegan mejor la transición."},
    6:{title:"Mantenerse Conectados",text:"El embarazo y la nueva paternidad ejercen una enorme presión sobre la relación. Las citas, la conversación ininterrumpida y el afecto físico requieren inversión intencional. La cercanía no se mantiene por sí sola. Reserven tiempo para estar juntos. Pregúntale qué la hace sentirse cerca de ti ahora, sin dar por hecho que es lo mismo que antes del embarazo."},
    7:{title:"Iniciadores de Discusión",text:"Prueba estos: ¿Qué es lo que más ilusión te hace? ¿Qué te da más miedo? ¿Qué desearías que hiciera más? ¿Qué desearías que dejara de hacer? ¿Qué te hace sentir que tienes apoyo ahora mismo? ¿Qué te ayudaría a sentirte más preparada? ¿Qué necesitas de mí esta semana en concreto?"},
  },
  ht:{
    0:{text:"Konvèsasyon ki rive pandan gwosès fòme eksperyans akouchman ak relasyon patènaj bonè. Kòmanse konvèsasyon difisil kounye a - pa paske li konfòtab, men paske li vin pi difisil yon fason enpòtan apre."},
    2:{title:"Valè Patènaj",text:"Ki valè ou vle elve timoun sa a avèk? Kòman ou pral jere disiplin? Ki sa disiplin vle di pou nou chak? Ki wòl fanmi nou soti ladan yo pral jwe? Sou ki bagay nou chak pa dispoze fè konpwomi? Koup ki dekouvri yo gen valè fondamantalman diferan nan mwa sis apre akouchman rate yon fenèt enpòtan."},
    5:{title:"Konvèsasyon Difisil",text:"Konvèsasyon ki pi difisil pandan gwosès souvan sou finans, divize travay, ak kisa ki pase nan relasyon an. Kòman ou ap divize konje parantal? Ki moun k ap fè ki travay lannuit? Ki plan nou genyen si li fè depresyon apre akouchman? Koup ki fè yo bonè navige tranzisyon an pi byen."},
    6:{title:"Rete Konekte",text:"Gwosès ak paran nouvo mete enòm presyon sou relasyon an. Dat lannuit, konvèsasyon san entèripsyon, ak afeksyon fizik mande envestisman entansyonèl. Rete pwòch mande efò. Pran yon randevou youn ak lòt pou n pase tan ansanm. Mande l sa ki fè l santi nou pwòch kounye a. Pa sipoze se menm bagay ak anvan gwosès la."},
    7:{title:"Kòmansè Diskisyon",text:"Eseye kesyon sa yo: Ki sa w ap tann ak plis kè kontan? Ki sa ki fè w plis pè? Ki sa ou ta renmen m fè pi souvan? Ki sa ou ta renmen m sispann fè? Ki sa ki fè w santi w jwenn sipò kounye a? Ki sa ki ta ede w santi w pi pare? Ki sa ou bezwen m fè pou ou semèn sa a menm?"},
  },
  fr:{
    0:{text:"Les conversations qui se passent pendant la grossesse façonnent l'expérience de l'accouchement et la relation parentale précoce. Commencez les conversations difficiles maintenant  -  non pas parce que c'est confortable, mais parce que cela devient beaucoup plus difficile plus tard."},
    2:{title:"Valeurs Parentales",text:"Avec quelles valeurs voulez-vous élever cet enfant? Comment gérerez-vous la discipline? Que signifie la discipline pour chacun de vous ? Quel rôle joueront vos familles d’origine ? Sur quels points ne souhaitez-vous pas faire de compromis ? Les couples qui découvrent qu'ils ont des valeurs fondamentalement différentes au sixième mois post-partum ont manqué une fenêtre significative."},
    5:{title:"Conversations Difficiles",text:"Les conversations les plus difficiles pendant la grossesse portent souvent sur les finances, le partage des tâches et ce qui arrive à la relation. Comment partagez-vous le congé parental ? Qui s’occupe de quoi la nuit ? Que prévoyez-vous si elle traverse une dépression post-partum ? Les couples qui les ont tôt traversent mieux la transition."},
    6:{title:"Rester Connectés",text:"La grossesse et la nouvelle parentalité mettent une pression énorme sur la relation. Les sorties, la conversation non interrompue et l'affection physique nécessitent un investissement intentionnel. Rester proches demande de l’attention. Réservez-vous du temps ensemble. Demandez-lui ce qui l’aide à se sentir proche de vous aujourd’hui, sans présumer que c’est la même chose qu’avant la grossesse."},
    7:{title:"Amorces de Discussion",text:"Essayez ceux-ci: Qu’est-ce qui vous réjouit le plus ? De quoi avez-vous le plus peur? Qu'aimeriez-vous que je fasse davantage? Qu'aimeriez-vous que j'arrête de faire? Qu’est-ce qui vous aide à vous sentir soutenue en ce moment ? Qu’est-ce qui vous aiderait à vous sentir mieux préparée ? De quoi avez-vous besoin de ma part cette semaine, concrètement ?"},
  },
};

const LABEL = {
  en:{title:"Conversations That Matter",subtitle:"Talking Through Every Stage",language:"Select language",section:"Section",light:"Light mode",dark:"Dark mode",figures:"About this guide",reflect:"Reflect together",hers:"Her fears",yours:"Your fears",say:"Don’t say",why:"Why it lands badly"},
  es:{title:"Conversaciones que importan",subtitle:"Hablar en cada etapa",language:"Seleccionar idioma",section:"Sección",light:"Modo claro",dark:"Modo oscuro",figures:"Acerca de esta guía",reflect:"Reflexionen juntos",hers:"Sus miedos",yours:"Tus miedos",say:"Evita decir",why:"Por qué puede doler"},
  fr:{title:"Les conversations qui comptent",subtitle:"Échanger à chaque étape",language:"Choisir la langue",section:"Section",light:"Mode clair",dark:"Mode sombre",figures:"À propos de ce guide",reflect:"Réfléchissez ensemble",hers:"Ses craintes",yours:"Vos craintes",say:"À éviter",why:"Pourquoi ces mots peuvent blesser"},
  ht:{title:"Konvèsasyon ki enpòtan",subtitle:"Pale ansanm nan chak etap",language:"Chwazi lang",section:"Seksyon",light:"Mòd klè",dark:"Mòd fonse",figures:"Konsènan gid sa a",reflect:"Reflechi ansanm",hers:"Laperèz pa li",yours:"Laperèz pa w",say:"Evite di",why:"Poukisa pawòl sa yo ka fè mal"},
};
const sectionIcons=[MessagesSquare,ClipboardList,Sprout,HeartHandshake,MessageCircle,Quote,Handshake,BookOpen];
const panel="mb-20 min-w-0 space-y-5 rounded-3xl border border-slate-200 bg-white p-4 leading-relaxed text-slate-900 sm:p-6 lg:mb-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";
const ring="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300";
const button="min-h-11 max-w-full scroll-mb-64 rounded-xl border border-slate-300 bg-white px-3 py-2 font-semibold dark:border-slate-600 dark:bg-slate-800 "+ring;
const divider="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-700";

function BirthPreferences({d}) {
  const [open,setOpen]=useState(null);
  const prefix=useId();
  return <><div className="divide-y divide-slate-200 dark:divide-slate-700">{d.topics.map((t,i)=>{
    const id=prefix+"-topic-"+i, expanded=open===i;
    return <section key={i}><h4><button type="button" className={"flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-semibold "+ring} aria-controls={id} aria-expanded={expanded} onClick={()=>setOpen(expanded?null:i)}>{t.topic}<ChevronDown aria-hidden="true" className={"h-4 w-4 shrink-0 "+(expanded?"rotate-180":"")}/></button></h4>
    <ol id={id} hidden={!expanded} className="max-w-prose list-decimal space-y-2 pb-4 pl-6">{t.questions.map(q=><li key={q}>{q}</li>)}</ol></section>
  })}</div><p className="max-w-prose rounded-xl border-l-4 border-cyan-600 bg-cyan-50 p-4 dark:bg-cyan-950/40">{d.your_job}</p></>;
}
function Fears({d,ui}){
  const [whose,setWhose]=useState("hers");
  return <><div className="flex flex-wrap gap-2">{["hers","yours"].map(key=><button type="button" key={key} aria-pressed={whose===key} className={button+" aria-pressed:border-cyan-600 aria-pressed:underline"} onClick={()=>setWhose(key)}>{ui[key]}</button>)}</div>
    <ul className="max-w-prose list-disc space-y-1 pl-6">{(whose==="hers"?d.her_fears:d.your_fears).map(t=><li key={t}>{t}</li>)}</ul>
    <dl className={divider}>{d.how.map(i=><div key={i.action} className="max-w-prose"><dt className="font-semibold">{i.action}</dt><dd>{i.detail}</dd></div>)}</dl></>;
}
function splitReading(text) {
  const stops=Array.from(text.matchAll(/[.!?] (?=[A-ZÀ-Þ])/g),m=>m.index+1);
  if(stops.length<2)return [text];
  const cut=stops.reduce((a,b)=>Math.abs(a-text.length/2)<Math.abs(b-text.length/2)?a:b);
  return [text.slice(0,cut),text.slice(cut).trimStart()];
}
export default function PartnerCommunicationGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }) {
  const [lang,setLang]=useState(language);
  useEffect(() => setLang(language), [language]);
  const changeLanguage=e=>{setLang(e.target.value);onLanguageChange(e.target.value)};
  const [section,setSection]=useState(activeSection);
  useEffect(()=>setSection(activeSection),[activeSection]);
  const [dark,setDark]=usePartnerGuideTheme(darkMode,onToggleTheme);
  const ui=LABEL[lang], navLabels=NAV[lang], g=GENERIC_DATA[lang];
  useEffect(()=>onSectionLabelsChange?.(navLabels),[onSectionLabelsChange,navLabels]);
  const kpis=[
    {value:"7",label:lang==="en"?"CONVERSATION TOPICS":lang==="es"?"TEMAS DE CONVERSACIÓN":lang==="ht"?"SIJÈ KONVÈSASYON":"SUJETS DE CONVERSATION"},
    {value:"12",label:lang==="en"?"FEARS NAMED":lang==="es"?"MIEDOS NOMBRADOS":lang==="ht"?"PÈ NOME":"PEURS NOMMÉES"},
    {value:NOT_SAY[lang].length,label:lang==="en"?"PHRASES TO NEVER SAY":lang==="es"?"FRASES QUE NUNCA DECIR":lang==="ht"?"FRAZ POU JANM DI":"PHRASES À NE JAMAIS DIRE"},
    {value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES"},
  ];

  const d=({1:BIRTH_PREFS,3:FEAR})[section]?.[lang];
  const reading=g[section===4?5:section===5?-1:section];
  const Icon=sectionIcons[section], ThemeIcon=dark?Sun:Moon;
  const chapter=<article key={section} lang={lang} data-communication-section={section} data-no-translate="true" className={panel}>
    <header className="flex items-start gap-3"><span className="rounded-xl bg-cyan-50 p-2.5 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200"><Icon aria-hidden="true" className="h-5 w-5"/></span><h3 className="self-center text-2xl font-bold leading-tight">{d?.title||reading?.title||navLabels[section]}</h3></header>
    {d && <p className="max-w-prose">{d.intro}</p>}
    {reading && <div className="max-w-prose space-y-3">{splitReading(reading.text).map(t=><p key={t}>{t}</p>)}</div>}
    {section===1 && <BirthPreferences d={d}/>}
    {section===3 && <Fears d={d} ui={ui}/>}
    {section===5 && <><p className="max-w-prose">{lang==="en"?"These are real things that partners say, usually with good intentions. All of them land badly. None of them are helpful. Knowing what not to say is as important as knowing what to say.":lang==="es"?"Estas son cosas reales que dicen las parejas, generalmente con buenas intenciones. Todas ellas tienen un impacto negativo. Saber qué no decir es tan importante como saber qué decir.":lang==="ht"?"Sa yo se bagay reyèl patnè di, souvan ak bon entansyon. Yo tout aterir mal. Konnen kisa pou pa di osi enpòtan pase konnen kisa pou di.":"Ce sont des choses réelles que disent les partenaires, généralement avec de bonnes intentions. Elles atterrissent toutes mal. Savoir quoi ne pas dire est aussi important que savoir quoi dire."}</p>
      <ol className="max-w-prose space-y-4">{NOT_SAY[lang].map(item=><li key={item.say} className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
        <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">{ui.say}</p><blockquote className="text-lg font-semibold">{item.say}</blockquote>
        <p className="text-sm font-semibold">{ui.why}</p><p>{item.why}</p></li>)}</ol></>}
    {d && <section className={divider}><h4 className="flex items-center gap-2 font-bold"><MessagesSquare aria-hidden="true" className="h-4 w-4"/>{ui.reflect}</h4><p className="max-w-prose">{d.discussion}</p></section>}
    <details className="border-t border-slate-200 dark:border-slate-700"><summary className={"min-h-12 scroll-mb-64 cursor-pointer py-3 font-semibold "+ring}>{ui.figures}</summary>
      <dl className="space-y-1">{kpis.map(k=><div key={k.label} className="flex flex-wrap items-baseline gap-2"><dt className="text-sm">{k.label}</dt><dd className="font-bold">{k.value}</dd></div>)}</dl>
    </details>
  </article>;
  if (embedded) return chapter;
  return <div data-theme={dark?"dark":"light"} lang={lang} data-no-translate="true" className="min-h-screen bg-slate-50 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100"><div className="mx-auto max-w-4xl space-y-4">
    <header className="space-y-3"><p>Dieudonne Partner Hub</p><h1 className="text-3xl font-bold">{ui.title}</h1><p>{ui.subtitle}</p><div className="flex flex-wrap gap-2">
    <button className={button} type="button" onClick={()=>setDark(!dark)}><ThemeIcon aria-hidden="true" className="mr-2 inline h-4 w-4"/>{dark?ui.light:ui.dark}</button>
    <select className={button} value={lang} aria-label={ui.language} onChange={changeLanguage}>{Object.entries({en:"English",es:"Español",fr:"Français",ht:"Kreyòl"}).map(([code,label])=><option key={code} value={code}>{label}</option>)}</select>
    <select className={button} value={section} aria-label={ui.section} onChange={e=>setSection(Number(e.target.value))}>{navLabels.map((label,i)=><option key={i} value={i}>{i+1}/8 · {label}</option>)}</select></div></header>
    {chapter}<nav aria-label={ui.section} className="flex flex-wrap justify-between gap-2">{section>0&&<button type="button" className={button} onClick={()=>setSection(section-1)}><ArrowLeft aria-hidden="true" className="mr-1 inline h-4 w-4"/>{navLabels[section-1]}</button>}{section<7&&<button type="button" className={button+" ml-auto"} onClick={()=>setSection(section+1)}>{navLabels[section+1]}<ArrowRight aria-hidden="true" className="ml-1 inline h-4 w-4"/></button>}</nav>
    <footer className="text-sm">Dieudonne Partner Hub · Created by and Researched by Chery Talent Management Agency</footer>
  </div></div>;
}
