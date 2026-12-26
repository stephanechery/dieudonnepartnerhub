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


// CDC follow-up interval and 2021 estimate: https://www.cdc.gov/maternal-infant-health/pregnancy-diabetes/index.html
// https://www.cdc.gov/hearher/maternal-warning-signs/index.html
// https://millionhearts.hhs.gov/tools-protocols/tools/hypertension-disorders-pregnancy.html
const COMPLICATIONS={
  gd:{
    en:{title:"Gestational Diabetes: Your Role",
      what:"Gestational diabetes (GD) develops during pregnancy and raises blood sugar. It often starts in the second or third trimester. Managing it helps support a healthy pregnancy and birth.",
      her_experience:["Checking blood sugar at the times her care team recommends","Following a meal plan developed with her care team","Possible insulin injections if needed","Extra appointments or ultrasounds","Worries about the baby’s size and health","Possible discussion of inducing labor before 40 weeks"],
      your_role:[
        {action:"Learn the diet with her",detail:"Do not eat freely in front of her. If she cannot have pasta, do not make pasta. This is one of the highest-impact things you can do  -  reducing the food envy and making the diet feel like a team effort."},
        {action:"Help with blood glucose tracking",detail:"Learn how to use the glucometer. Help log the results. Notice patterns with her. This is tedious daily labor she should not have to do entirely alone."},
        {action:"Never say 'just a little won't hurt'",detail:"It might. The diet is medically prescribed. Do not undermine it even with good intentions."},
        {action:"Attend the nutrition counseling appointment",detail:"If one is offered, go. The information will make you a better support partner."},
        {action:"Prepare GD-friendly meals",detail:"Learn 3-5 meals that work within her dietary guidelines. This is one of the most practical forms of care available."},
      ],
      after:"GD usually goes away after birth, but the risk of type 2 diabetes remains higher. Offer to help her arrange a diabetes test with her care team 4 to 12 weeks after birth.",
      discussion:"How has GD changed your daily routines? What has been hardest about managing this? What would make the dietary restrictions easier to live with?",
    },
    es:{title:"Diabetes Gestacional: Tu Rol",
      what:"La diabetes gestacional (DG) aparece durante el embarazo y eleva el azúcar en la sangre. Suele comenzar en el segundo o tercer trimestre. Controlarla ayuda a tener un embarazo y un parto saludables.",
      her_experience:["Medirse el azúcar en la sangre cuando lo indique su equipo de salud","Seguir un plan de alimentación acordado con su equipo de salud","Posibles inyecciones de insulina si las necesita","Citas o ecografías adicionales","Preocupación por el tamaño y la salud del bebé","Posible conversación sobre inducir el parto antes de las 40 semanas"],
      your_role:[
        {action:"Aprende la dieta con ella",detail:"No comas libremente frente a ella. Si no puede comer pasta, no hagas pasta. Reduce la envidia por la comida y hace que la dieta se sienta como un esfuerzo de equipo."},
        {action:"Ayuda con el seguimiento de glucosa",detail:"Aprende a usar el glucómetro. Ayuda a registrar los resultados. Nota los patrones con ella."},
        {action:"Nunca digas 'un poco no hará daño'",detail:"Podría hacerlo. La dieta está prescrita médicamente. No la socaves incluso con buenas intenciones."},
        {action:"Asiste a la cita de nutrición",detail:"Si se ofrece una, ve. La información te hará un mejor apoyo."},
        {action:"Prepara comidas aptas para DG",detail:"Aprende 3-5 comidas que funcionen dentro de sus pautas dietéticas."},
      ],
      after:"La DG suele desaparecer después del parto, pero el riesgo de diabetes tipo 2 sigue siendo mayor. Ofrécete a ayudarla a programar con su equipo de salud una prueba de diabetes entre 4 y 12 semanas después del parto.",
      discussion:"¿Cómo ha cambiado la DG tus rutinas diarias? ¿Qué ha sido lo más difícil de manejar? ¿Qué haría las restricciones dietéticas más fáciles de sobrellevar?",
    },
    ht:{title:"Dyabèt Gwosès: Wòl Ou",
      what:"Dyabèt gwosès (DG) parèt pandan gwosès la epi li fè kantite sik nan san an monte. Li konn kòmanse nan dezyèm oswa twazyèm trimès la. Lè li kontwole dyabèt la, sa ka ede gwosès la ak akouchman an byen pase.",
      her_experience:["Mezire sik nan san l nan lè ekip swen li a rekòmande","Suiv plan alimantasyon li fè ak ekip swen li a","Li ka bezwen piki ensilin","Randevou oswa ekografi anplis","Enkyetid pou gwosè ak sante tibebe a","Li ka pale ak ekip la sou posiblite pou yo pwovoke akouchman an anvan 40 semèn"],
      your_role:[
        {action:"Aprann dyèt la avèk li",detail:"Pa manje libreman devan li. Si li pa ka manje pâtes, pa fè pâtes. Sa diminye jalouzi manje ak fè dyèt la santi yon efò ekip."},
        {action:"Ede ak swivi glukoz",detail:"Aprann kòman itilize glukometè a. Ede anrejistre rezilta yo. Remake modèl avèk li."},
        {action:"Pa janm di « Yon ti kras p ap fè w anyen »",detail:"Respekte plan alimantasyon li te etabli ak ekip swen li a."},
        {action:"Asiste randevou konsèy nitrisyon",detail:"Si yo ofri youn, ale. Enfòmasyon an pral fè ou yon pi bon sipò."},
        {action:"Prepare repa apwopriye DG",detail:"Aprann 3-5 repa ki travay nan gid dyetètik li yo."},
      ],
      after:"DG konn disparèt apre akouchman, men risk pou l gen dyabèt tip 2 rete pi wo. Ofri pou w ede l pran randevou ak ekip swen li a pou l fè yon tès dyabèt ant 4 ak 12 semèn apre akouchman an.",
      discussion:"Kòman DG chanje woutinn jounalyè ou? Ki sa ki pi difisil nan jere sa a? Kisa ki ta fè restriksyon dyetètik yo pi fasil pou viv ak yo?",
    },
    fr:{title:"Diabète Gestationnel: Votre Rôle",
      what:"Le diabète gestationnel (DG) apparaît pendant la grossesse et augmente le taux de sucre dans le sang. Il survient souvent au deuxième ou au troisième trimestre. Sa prise en charge favorise le bon déroulement de la grossesse et de l’accouchement.",
      her_experience:["Mesurer sa glycémie aux moments recommandés par son équipe soignante","Suivre un plan alimentaire défini avec son équipe soignante","Injections d’insuline si nécessaire","Rendez-vous ou échographies supplémentaires","Inquiétudes sur la taille et la santé du bébé","Discussion possible sur un déclenchement de l’accouchement avant 40 semaines"],
      your_role:[
        {action:"Apprenez le régime avec elle",detail:"Ne mangez pas librement devant elle. Si elle ne peut pas manger de pâtes, ne faites pas de pâtes. Cela réduit l'envie alimentaire et fait du régime un effort d'équipe."},
        {action:"Aidez au suivi de la glycémie",detail:"Apprenez à utiliser le glucomètre. Aidez à enregistrer les résultats. Remarquez les tendances avec elle."},
        {action:"Ne dites jamais 'un peu ne fera pas de mal'",detail:"Peut-être que si. Le régime est prescrit médicalement. Ne le sapez pas même avec de bonnes intentions."},
        {action:"Assistez au rendez-vous de conseil nutritionnel",detail:"Si un est proposé, allez-y. L'information fera de vous un meilleur soutien."},
        {action:"Préparez des repas adaptés au DG",detail:"Apprenez 3-5 repas qui fonctionnent dans ses directives alimentaires."},
      ],
      after:"Le DG disparaît généralement après l’accouchement, mais le risque de diabète de type 2 reste plus élevé. Proposez de l’aider à organiser avec son équipe soignante un dépistage du diabète entre 4 et 12 semaines après l’accouchement.",
      discussion:"Comment le DG a-t-il changé vos routines quotidiennes? Qu'est-ce qui a été le plus difficile à gérer? Qu'est-ce qui rendrait les restrictions alimentaires plus faciles à vivre?",
    },
  },
  preeclampsia:{
    en:{title:"Preeclampsia: Warning Signs You Must Know",
      what:"Preeclampsia causes high blood pressure and can affect organs such as the liver and kidneys. It usually starts after 20 weeks of pregnancy and can also start after birth. It can worsen quickly. It is not her fault.",
      warning_signs:["A severe headache, or one that persists or gets worse","Vision changes such as blurring, spots, flashes or sensitivity to light","Severe pain in the upper right abdomen or shoulder","Sudden, marked swelling of the face, hands or feet","Sudden weight gain","Trouble breathing"],
      critical:"If she has any of these signs, help her get medical care immediately. Do not wait for an appointment or a callback. Severe complications can include seizures (eclampsia) or HELLP syndrome.",
      your_role:[
        "Know the warning signs. Memorize them.",
        "Do not dismiss any of these symptoms as 'just pregnancy'",
        "Listen to her concerns. Offer to call or go with her as she gets care right away",
        "Know which hospital she will deliver at and the fastest route",
        "If she is admitted for monitoring: be present, take notes, ask questions",
        "Learn to take her blood pressure if home monitoring is prescribed",
      ],
      discussion:"Do you know the warning signs of preeclampsia? Have you memorized them? What would you do if she developed a severe headache in the middle of the night?",
    },
    es:{title:"Preeclampsia: Señales de Advertencia que Debes Conocer",
      what:"La preeclampsia eleva la presión arterial y puede afectar órganos como el hígado y los riñones. Suele aparecer después de las 20 semanas de embarazo y también puede aparecer después del parto. Puede empeorar rápidamente. No es culpa de ella.",
      warning_signs:["Dolor de cabeza intenso o que persiste o empeora","Cambios en la visión, como visión borrosa, manchas, destellos o sensibilidad a la luz","Dolor intenso en la parte superior derecha del abdomen o en el hombro","Hinchazón repentina y marcada de la cara, las manos o los pies","Aumento repentino de peso","Dificultad para respirar"],
      critical:"Ante cualquiera de estas señales, ayúdala a recibir atención médica de inmediato. No esperes una cita ni a que te devuelvan la llamada. Las complicaciones graves pueden incluir convulsiones (eclampsia) o el síndrome HELLP.",
      your_role:[
        "Conoce las señales de advertencia. Memorízalas.",
        "No desestimes ninguno de estos síntomas como 'solo embarazo'",
        "Escucha sus inquietudes. Ofrécete a llamar o a acompañarla para que reciba atención de inmediato",
        "Conoce cuál hospital para el parto y la ruta más rápida",
        "Si es ingresada para monitoreo: sé presente, toma notas, haz preguntas",
        "Aprende a tomar su presión arterial si se prescribe monitoreo en casa",
      ],
      discussion:"¿Conoces las señales de advertencia de la preeclampsia? ¿Las has memorizado? ¿Qué harías si desarrollara un dolor de cabeza severo en medio de la noche?",
    },
    ht:{title:"Preyeklampsi: Siy Avètisman Ou Dwe Konnen",
      what:"Preyeklampsi fè tansyon monte epi li ka afekte ògàn tankou fwa ak ren. Anjeneral li kòmanse apre 20 semèn gwosès, men li ka parèt apre akouchman tou. Li ka vin pi grav byen vit. Se pa fòt li.",
      warning_signs:["Gwo tèt fè mal oswa tèt fè mal ki pa pase oswa ki vin pi rèd","Chanjman nan vizyon: li wè twoub, li wè tach oswa ekla, oubyen limyè deranje l","Gwo doulè anwo vant lan sou bò dwat oswa nan zepòl","Figi, men oswa pye ki vin anfle anpil bridsoukou","Pran pwa bridsoukou","Difikilte pou respire"],
      critical:"Si li gen youn nan siy sa yo, ede l jwenn swen medikal tousuit. Pa tann yon randevou ni pa tann yo rele w tounen. Konplikasyon grav yo ka gen ladan yo konvilsyon (eklanpsi) oswa sendwòm HELLP.",
      your_role:[
        "Konnen siy avètisman yo. Memorize yo.",
        "Pa rejte okenn nan sentòm sa yo kòm 'jis gwosès'",
        "Koute sa k ap enkyete l. Ofri pou w rele oswa akonpaye l pou l jwenn swen tousuit",
        "Konnen ki lopital pou akouchman ak wout ki pi rapid",
        "Si yo admèt li pou siveyans: prezan, pran nòt, poze kesyon",
        "Aprann pran tansyon li si siveyans lakay preskri",
      ],
      discussion:"Eske ou konnen siy avètisman preyeklampsi? Eske ou memorize yo? Kisa ou ta fè si li ta devlope yon tèt fè mal grav nan mitan lannuit?",
    },
    fr:{title:"Prééclampsie: Signes d'Alerte que Vous Devez Connaître",
      what:"La prééclampsie entraîne une hypertension et peut toucher des organes comme le foie et les reins. Elle apparaît généralement après 20 semaines de grossesse, mais peut aussi survenir après l’accouchement. Elle peut s’aggraver rapidement. Ce n’est pas sa faute.",
      warning_signs:["Mal de tête intense, persistant ou qui s’aggrave","Troubles de la vue : vision floue, taches, éclairs ou sensibilité à la lumière","Douleur intense en haut à droite du ventre ou à l’épaule","Gonflement soudain et marqué du visage, des mains ou des pieds","Prise de poids soudaine","Difficulté à respirer"],
      critical:"Si l’un de ces signes apparaît, aidez-la à obtenir des soins médicaux immédiatement. N’attendez ni un rendez-vous ni un rappel. Les complications graves peuvent inclure des convulsions (éclampsie) ou le syndrome HELLP.",
      your_role:[
        "Connaissez les signes d'alerte. Mémorisez-les.",
        "Ne minimisez aucun de ces symptômes comme 'juste la grossesse'",
        "Écoutez ses préoccupations. Proposez de téléphoner ou de l’accompagner pour qu’elle reçoive des soins sans attendre",
        "Connaissez quel hôpital pour l'accouchement et le chemin le plus rapide",
        "Si elle est admise pour surveillance: soyez présent, prenez des notes, posez des questions",
        "Apprenez à prendre sa tension artérielle si une surveillance à domicile est prescrite",
      ],
      discussion:"Connaissez-vous les signes d'alerte de la prééclampsie? Les avez-vous mémorisés? Que feriez-vous si elle développait des maux de tête sévères au milieu de la nuit?",
    },
  },
  // https://medlineplus.gov/ency/article/001488.htm
  // https://www.cdc.gov/stillbirth/data-research/index.html
  loss:{
    en:{title:"Pregnancy Loss: How to Walk Alongside Her",
      what:"Among women who know they are pregnant, about 10% to 25% experience a miscarriage. In the U.S., about 1 in 175 births is a stillbirth. People often struggle to talk about loss. Partners may feel alone, expected to be strong while grieving too.",
      her_grief:["She may feel her body failed her  -  this is almost never true, and rarely something that could have been prevented","She may feel guilt, even without logical cause","She may feel angry  -  at you, at pregnant people, at the world","She may not want comfort, information, or silver linings","She may need to talk about the baby as a baby  -  not a pregnancy, not a loss","Her grief does not have a timeline. Yours does not either."],
      your_grief:["Your grief is real even if it is less visible","You may feel pressure to be strong for her while having no one to be strong for you","You may have processed differently  -  faster or slower  -  and this can create distance","Finding someone to talk to  -  a therapist, a trusted friend, a loss support group  -  is not betrayal","Your grief does not have to look like hers to be valid"],
      what_to_say:[
        {say:"I am so sorry.",why:"Simple. True. Does not ask anything of her."},
        {say:"You do not have to say anything. I am here.",why:"Removes the pressure to perform grief in the way others expect."},
        {say:"Tell me about them.",why:"Treats the baby as a person worth naming and knowing."},
        {say:"I loved them too.",why:"Acknowledges that the loss is shared."},
        {say:"I do not know what to say but I am not going anywhere.",why:"Honesty about helplessness without abandonment."},
      ],
      avoid:["At least you know you can get pregnant","Everything happens for a reason","You can always try again","It was so early","At least it happened now and not later","The baby is in a better place","Try to stay positive"],
      practical:["Offer to handle paperwork and calls if she wants","Ask whether she wants a keepsake such as footprints, photos or a memory box, and what the hospital can offer","Ask if a memorial or ritual would be meaningful to her","Keep checking in during the weeks that follow","Note the due date and ask how she would like to acknowledge it"],
      discussion:"How did you experience the loss differently from her? What did you need that you did not get? What can you do to make sure both of your grief is acknowledged?",
    },
    es:{title:"Pérdida del Embarazo: Cómo Caminar a Su Lado",
      what:"Entre las mujeres que saben que están embarazadas, entre el 10 % y el 25 % tienen un aborto espontáneo. En Estados Unidos, aproximadamente 1 de cada 175 bebés nace sin vida. A menudo cuesta hablar de la pérdida. Como pareja, puedes sentirte a solas con tu duelo mientras los demás esperan que seas fuerte.",
      her_grief:["Puede sentir que su cuerpo le falló. Recuérdale que no tiene la culpa","Puede sentir culpa sin motivo","Puede sentir enojo contigo, con las personas embarazadas o con el mundo","Tal vez no quiera consuelo, explicaciones ni que le busquen el lado positivo","Quizá necesite hablar de su bebé como un bebé, no solo de un embarazo o de una pérdida","Su duelo no tiene un plazo. El tuyo tampoco."],
      your_grief:["Tu duelo es real aunque se note menos","Puedes sentir presión para ser fuerte sin tener quién te apoye","Pueden vivir el duelo a ritmos distintos y eso puede distanciarlos","Hablar con un terapeuta, una amistad de confianza o un grupo de apoyo al duelo no es una traición","Tu duelo no tiene que parecerse al de ella para ser válido"],
      what_to_say:[
        {say:"Lo siento mucho.",why:"Simple. Verdadero. No le pide nada."},
        {say:"No tienes que decir nada. Estoy aquí.",why:"Elimina la presión de expresar el duelo como otros esperan."},
        {say:"Háblame de tu bebé.",why:"Reconoce al bebé como una persona a quien se puede nombrar y conocer."},
        {say:"Yo también quería a nuestro bebé.",why:"Reconoce que la pérdida es compartida."},
        {say:"No sé qué decir pero no me voy a ningún lado.",why:"Honestidad sobre la impotencia sin abandono."},
      ],
      avoid:["Al menos sabes que puedes quedar embarazada","Todo pasa por una razón","Siempre pueden intentarlo de nuevo","Era muy pronto","Por lo menos pasó ahora y no más adelante","El bebé está en un lugar mejor","Trata de mantenerte positiva"],
      practical:["Ofrécete a ocuparte de los trámites y las llamadas si ella quiere","Pregunta si desea un recuerdo, como huellas, fotos o una caja de recuerdos, y qué puede ofrecer el hospital","Pregúntale si le gustaría una ceremonia o un ritual en memoria del bebé","Sigue preguntándole cómo está durante las semanas siguientes","Anota la fecha prevista del parto y pregúntale cómo le gustaría recordarla"],
      discussion:"¿Cómo experimentaste la pérdida de manera diferente a ella? ¿Qué necesitabas que no obtuviste? ¿Qué puedes hacer para asegurarte de que el duelo de ambos sea reconocido?",
    },
    ht:{title:"Pèt Gwosès: Kòman Mache Bò Li",
      what:"Pami fanm ki konnen yo ansent, anviwon 10 % rive 25 % fè foskouch. Ozetazini, anviwon 1 sou 175 tibebe fèt san lavi. Moun souvan twouve li difisil pou yo pale de pèt sa a. Kòm patnè, ou ka santi w poukont ou pandan lòt moun ap tann pou w rete djanm malgre chagren pa w.",
      her_grief:["Li ka santi kò l trayi l. Fè l sonje se pa fòt li","Li ka santi l koupab menm lè pa gen rezon","Li ka fache kont ou, kont moun ki ansent oswa kont lemonn antye","Li gendwa pa vle konsolasyon, esplikasyon oswa moun k ap chèche bon kote nan sa k rive a","Li ka bezwen pale de tibebe a kòm yon tibebe, pa sèlman de yon gwosès oswa yon pèt","Pa gen delè pou chagren li. Pa gen delè pou pa w nonplis."],
      your_grief:["Chagren pa w la reyèl menm si li parèt mwens","Ou ka santi ou oblije rete djanm pou li san w pa gen pèsonn pou soutni w","Nou ka viv chagren an nan rit pa nou chak. Sa ka mete distans ant nou","Pale ak yon terapis, yon zanmi ou fè konfyans oswa yon gwoup sipò pou moun ki nan dèy se pa yon trayizon","Chagren w pa oblije sanble ak pa l pou l gen valè"],
      what_to_say:[
        {say:"Mwen trè dezole.",why:"Senp. Vre. Pa mande anyen nan li."},
        {say:"Ou pa bezwen di anyen. Mwen la.",why:"Retire presyon pou eksprime chagren jan lòt moun atann."},
        {say:"Pale m de tibebe w la.",why:"Sa montre tibebe a se yon moun ki merite pou yo site non l epi konnen l."},
        {say:"Mwen te renmen tibebe nou an tou.",why:"Sa rekonèt se nou toude ki viv pèt sa a."},
        {say:"Mwen pa konnen kisa pou di men mwen pa prale.",why:"Onèstete sou enpotans san abandone."},
      ],
      avoid:["Omwen ou konnen ou ka ansent","Tout bagay rive pou yon rezon","Nou ka toujou eseye ankò","Li te bonè anpil toujou","Omwen sa rive kounye a, pa pita","Tibebe a yon kote ki pi bon","Eseye rete pozitif"],
      practical:["Ofri pou w okipe papye ak apèl yo si li vle","Mande si li vle yon souvni tankou anprent pye, foto oswa yon bwat souvni, epi mande sa lopital la ka ofri","Mande l si li ta renmen yon seremoni oswa yon rit pou sonje tibebe a","Kontinye mande l kijan l ye pandan semèn k ap vini yo","Note dat akouchman an te prevwa a epi mande l kijan li ta renmen sonje dat sa a"],
      discussion:"Kòman ou eksperyanse pèt la diferaman pase li? Kisa ou te bezwen ou pa te jwenn? Kisa ou ka fè pou asire chagren tou de nou rekonèt?",
    },
    fr:{title:"Perte de Grossesse: Comment Marcher à Ses Côtés",
      what:"Parmi les femmes qui se savent enceintes, environ 10 % à 25 % font une fausse couche. Aux États-Unis, environ 1 bébé sur 175 naît sans vie. Il est souvent difficile de parler de cette perte. Les partenaires peuvent se sentir seuls face à leur deuil si l’entourage attend d’eux qu’ils restent forts.",
      her_grief:["Elle peut avoir l’impression que son corps l’a trahie. Rappelez-lui qu’elle n’est pas responsable","Elle peut se sentir coupable, même sans raison","Elle peut être en colère contre vous, les personnes enceintes ou le monde entier","Elle ne veut peut-être ni réconfort ni explications, ni qu’on cherche un côté positif","Elle peut avoir besoin de parler de son bébé comme d’un bébé, pas seulement d’une grossesse ou d’une perte","Son deuil n’a pas de calendrier. Le vôtre non plus."],
      your_grief:["Votre deuil est réel même s’il se voit moins","Vous pouvez vous sentir obligé de tenir bon pour elle sans avoir de soutien vous-même","Vous pouvez vivre votre deuil à des rythmes différents et cela peut vous éloigner","Parler à un thérapeute, à un proche de confiance ou à un groupe de soutien au deuil n’est pas une trahison","Votre deuil n’a pas à ressembler au sien pour être légitime"],
      what_to_say:[
        {say:"Je suis tellement désolé.",why:"Simple. Vrai. Ne lui demande rien."},
        {say:"Tu n'as pas à dire quoi que ce soit. Je suis là.",why:"Enlève la pression d'exprimer le deuil comme les autres s'y attendent."},
        {say:"Parle-moi de ton bébé.",why:"Le bébé est reconnu comme une personne qu’on peut nommer et apprendre à connaître."},
        {say:"Moi aussi, j’aimais notre bébé.",why:"Ces mots reconnaissent que la perte est partagée."},
        {say:"Je ne sais pas quoi dire mais je ne vais nulle part.",why:"Honnêteté sur l'impuissance sans abandon."},
      ],
      avoid:["Au moins tu sais que tu peux tomber enceinte","Tout arrive pour une raison","Vous pourrez toujours réessayer","C’était si tôt","Au moins c’est arrivé maintenant et pas plus tard","Le bébé est dans un monde meilleur","Essaie de rester positive"],
      practical:["Proposez de vous occuper des démarches et des appels si elle le souhaite","Demandez-lui si elle souhaite un souvenir, comme des empreintes de pieds, des photos ou une boîte à souvenirs, puis renseignez-vous auprès de l’hôpital","Demandez-lui si une cérémonie ou un rituel en mémoire du bébé lui ferait du bien","Continuez à prendre de ses nouvelles dans les semaines qui suivent","Notez la date prévue de l’accouchement et demandez-lui comment elle aimerait la marquer"],
      discussion:"Comment avez-vous vécu la perte différemment d'elle? De quoi aviez-vous besoin que vous n'avez pas reçu? Que pouvez-vous faire pour vous assurer que le deuil de vous deux est reconnu?",
    },
  },
};

const BEDREST={
  en:{title:"Bedrest Support: When She Cannot Get Up",
    intro:"If her care team has advised limiting activity, ask her what that means for daily life. Changes to work, independence, time with friends and preparations for the baby can be hard. Follow her lead and the care team’s instructions.",
    practical:[
      "Handle all cooking, cleaning, laundry, and household management",
      "Set up her bedrest station: water, snacks, remote, phone charger, medications, comfort items all in reach",
      "Coordinate visitors so she has company without being drained",
      "Ask which updates she wants you to share with family",
      "Help her find things she wants within reach, such as a bed tray, a pregnancy pillow or something to watch",
      "Offer to help her get to appointments and come along if she wants",
    ],
    emotional:[
      "If she feels guilty for resting, remind her that she does not need to earn your support",
      "She may be bored, frustrated, anxious, or all three simultaneously",
      "Ask what she needs emotionally each day  -  it changes",
      "Avoid making her feel like a burden when you talk about the tasks you have taken on",
      "Find activities you can do together where she rests that fit her care plan",
    ],
    discussion:"What has been the hardest part of bedrest for each of you? What has helped? What is still missing?",
  },
  es:{title:"Apoyo en Reposo: Cuando Ella No Puede Levantarse",
    intro:"Si su equipo de salud le ha indicado limitar la actividad, pregúntale qué implica para su día a día. Los cambios en su trabajo, su autonomía, su vida social y los preparativos para el bebé pueden ser difíciles. Sigue sus preferencias y las indicaciones de su equipo de salud.",
    practical:[
      "Maneja toda la cocina, limpieza, lavandería y gestión del hogar",
      "Configura su estación de reposo: agua, bocadillos, control remoto, cargador de teléfono, medicamentos al alcance",
      "Coordina visitantes para que tenga compañía sin agotarse",
      "Pregúntale qué noticias quiere que compartas con la familia",
      "Ayúdala a conseguir lo que quiera tener a mano, como una bandeja de cama, una almohada de embarazo o algo para ver",
      "Ofrécete a ayudarla a llegar a las citas y a acompañarla si quiere",
    ],
    emotional:[
      "Si se siente culpable por descansar, recuérdale que no tiene que ganarse tu apoyo",
      "Puede estar aburrida, frustrada, ansiosa, o las tres simultáneamente",
      "Pregunta qué necesita emocionalmente cada día  -  cambia",
      "Al hablar de las tareas que has asumido, evita hacerla sentir como una carga",
      "Busquen actividades para hacer juntos donde ella descansa y que se ajusten a su plan de cuidados",
    ],
    discussion:"¿Qué ha sido lo más difícil del reposo para cada uno? ¿Qué ha ayudado? ¿Qué todavía falta?",
  },
  ht:{title:"Sipò Repo: Lè Li Pa Ka Leve",
    intro:"Si ekip swen li a mande l limite aktivite l, mande l ki sa sa chanje nan lavi li chak jou. Chanjman nan travay, nan endepandans li, nan tan pou zanmi ak nan preparasyon pou tibebe a ka difisil. Respekte chwa li ak konsèy ekip swen li a.",
    practical:[
      "Jere tout kwizin, netwayaj, lesiv, ak jestyon kay",
      "Mete estasyon repo li: dlo, goute, telekomand, chajè telefòn, medikaman touche",
      "Kòdone vizitè pou li gen konpayi san epwize",
      "Mande l ki nouvèl li vle w bay fanmi an",
      "Ede l jwenn sa li vle gen toupre li, tankou yon plato pou kabann, yon zòrye pou gwosès oswa yon bagay pou gade",
      "Ofri pou w ede l rive nan randevou li yo epi akonpaye l si li vle",
    ],
    emotional:[
      "Si l santi l koupab paske l ap repoze l, fè l sonje li pa bezwen fè anyen pou l merite sipò w",
      "Li ka annwi, fristire, enkyete, oswa twa an menm tan",
      "Mande kisa li bezwen emosyonèlman chak jou  -  li chanje",
      "Lè w ap pale sou travay ou pran sou do w, evite fè l santi li se yon chay",
      "Chèche aktivite nou ka fè ansanm kote l ap repoze a ki respekte plan swen li a",
    ],
    discussion:"Ki sa ki te pi difisil pou chak youn sou repo? Ki sa ki te ede? Ki sa ki toujou manke?",
  },
  fr:{title:"Soutien au Repos: Quand Elle Ne Peut Pas Se Lever",
    intro:"Si son équipe soignante lui a conseillé de limiter ses activités, demandez-lui ce que cela change au quotidien. Le travail, l’autonomie, la vie sociale et les préparatifs pour le bébé peuvent s’en trouver bouleversés. Respectez ses choix et les consignes de son équipe soignante.",
    practical:[
      "Gérez toute la cuisine, le nettoyage, la lessive et la gestion du foyer",
      "Installez sa station de repos: eau, collations, télécommande, chargeur, médicaments à portée",
      "Coordonnez les visiteurs pour qu'elle ait de la compagnie sans être épuisée",
      "Demandez-lui quelles nouvelles elle souhaite que vous transmettiez à la famille",
      "Aidez-la à trouver ce qu’elle veut garder à portée de main, par exemple un plateau de lit, un coussin de grossesse ou de quoi regarder un film",
      "Proposez de l’aider à se rendre à ses rendez-vous et de l’accompagner si elle le souhaite",
    ],
    emotional:[
      "Si elle se sent coupable de se reposer, rappelez-lui qu’elle n’a pas à mériter votre soutien",
      "Elle peut s'ennuyer, être frustrée, anxieuse, ou les trois simultanément",
      "Demandez ce dont elle a besoin émotionnellement chaque jour  -  cela change",
      "Évitez de lui donner l’impression d’être un fardeau en évoquant les tâches que vous avez prises en charge",
      "Cherchez des activités à faire ensemble là où elle se repose, dans le respect de son plan de soins",
    ],
    discussion:"Qu'est-ce qui a été le plus difficile pour chacun de vous pendant le repos? Qu'est-ce qui a aidé? Qu'est-ce qui manque encore?",
  },
};

// Non-clinical interface labels.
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

// https://www.cdc.gov/maternal-infant-health/preterm-birth/index.html
// https://www.nichd.nih.gov/health/topics/preterm/conditioninfo/symptoms
const GENERIC_G8={
  en:{
    0:{text:"Most partner education assumes a smooth, uncomplicated pregnancy. But gestational diabetes, preeclampsia, preterm labor, bedrest, and pregnancy loss are far more common than most people know. This guide addresses the complications nobody wants to talk about  -  because knowing how to show up when things go wrong is one of the most important things a partner can do."},
    3:{title:"Preterm Labor and NICU Preparation",parts:["In 2022, about 1 in 10 babies born in the U.S. arrived before 37 weeks of pregnancy. A stay in the neonatal intensive care unit (NICU) can be hard on parents.","Before 37 weeks, regular contractions, pelvic pressure, low back pain, a change in vaginal discharge or leaking fluid can signal preterm labor. If she has any of these signs, help her get medical care immediately. Do not wait for a callback.","In the NICU, learn the team’s names, ask questions during rounds and take notes. Ask when skin-to-skin contact is safe. Check how she is feeling and help her find mental health support if she wants it."]},
    6:{title:"High-Risk Mindset",text:"A high-risk pregnancy requires a partner who can stay calm when information is scary, advocate consistently, absorb information on behalf of both of you, and maintain hope without denying the reality. This is one of the most demanding emotional roles in parenthood. Give yourself permission to struggle. Get support for yourself. You cannot be her rock if you are drowning. The goal is not to be fearless. The goal is to be present and functional despite the fear."},
    7:{title:"Finding Support",text:"High-risk pregnancy and pregnancy loss both come with inadequate support systems. For complications: ask your provider specifically for a social worker referral, a maternal-fetal medicine specialist if not already involved, and support resources for partners. For pregnancy loss: The National Share Office (nationalshare.org), Still Standing Magazine, and local hospital grief programs serve both parents. You are not expected to navigate this without support. Finding it is not weakness. It is wisdom."},
  },
  es:{
    0:{text:"La mayoría de la educación para parejas asume un embarazo sin complicaciones. Pero la diabetes gestacional, la preeclampsia, el parto prematuro, el reposo y la pérdida del embarazo son mucho más comunes de lo que la mayoría de la gente sabe. Esta guía aborda las complicaciones de las que nadie quiere hablar."},
    3:{title:"Parto Prematuro y Preparación para la UCIN",parts:["En 2022, aproximadamente 1 de cada 10 bebés nacidos en Estados Unidos nació antes de las 37 semanas de embarazo. Una estancia en la unidad de cuidados intensivos neonatales (UCIN) puede ser difícil para la familia.","Antes de las 37 semanas, las contracciones regulares, la presión en la pelvis, el dolor en la parte baja de la espalda, los cambios en el flujo vaginal o la pérdida de líquido pueden indicar un parto prematuro. Ante cualquiera de estas señales, ayúdala a recibir atención médica de inmediato. No esperes a que te devuelvan la llamada.","En la UCIN, aprende los nombres del personal, haz preguntas durante las rondas y toma notas. Pregunta cuándo es seguro el contacto piel con piel. Pregúntale cómo se siente y ayúdala a buscar apoyo para su salud mental si lo desea."]},
    6:{title:"Mentalidad de Alto Riesgo",text:"Un embarazo de alto riesgo requiere una pareja que pueda mantenerse tranquila cuando la información es aterradora, abogar consistentemente y mantener la esperanza sin negar la realidad. El objetivo no es ser valiente. El objetivo es estar presente y funcional a pesar del miedo."},
    7:{title:"Encontrar Apoyo",text:"El embarazo de alto riesgo y la pérdida del embarazo vienen con sistemas de apoyo inadecuados. Para complicaciones: pide a tu proveedor una derivación a trabajo social. Para la pérdida del embarazo: The National Share Office (nationalshare.org) sirve a ambos padres. Encontrar apoyo no es debilidad. Es sabiduría."},
  },
  ht:{
    0:{text:"Pifò edikasyon patnè sipoze yon gwosès san konplikasyon. Men dyabèt gwosès, preyeklampsi, travay prematire, repo, ak pèt gwosès pi kouran pase pifò moun konnen. Gid sa a adrese konplikasyon pèsòn pa vle pale sou yo."},
    3:{title:"Travay Prematire ak Preparasyon UCIN",parts:["An 2022, anviwon 1 sou 10 tibebe ki te fèt Ozetazini te fèt anvan 37 semèn gwosès. Li ka difisil pou paran yo lè tibebe a rete nan inite swen entansif pou tibebe ki fèk fèt (UCIN).","Anvan 37 semèn, kontraksyon regilye, presyon nan basen, doulè anba do, chanjman nan sekresyon vajinal oswa likid k ap koule nan vajen ka vle di tranche a kòmanse twò bonè. Si li gen youn nan siy sa yo, ede l jwenn swen medikal tousuit. Pa tann yo rele w tounen.","Nan UCIN, aprann non moun nan ekip la, poze kesyon pandan vizit yo epi pran nòt. Mande ki lè yo ka mete tibebe a po sou po san danje. Mande l kijan l santi l epi ede l jwenn sipò pou sante mantal li si li vle."]},
    6:{title:"Mantal Gwo Risk",text:"Yon gwosès gwo risk mande yon patnè ki ka rete trankil lè enfòmasyon pè, defann konsistaman, epi kenbe espwa san nye reyalite. Objektif la pa pou san pè. Objektif la se prezan ak fonksyonèl malgre pè a."},
    7:{title:"Jwenn Sipò",text:"Gwosès gwo risk ak pèt gwosès vini ak sistèm sipò ki pa ase. Pou konplikasyon: mande pwofesyonèl ou yon referans travay sosyal. Pou pèt gwosès: The National Share Office (nationalshare.org) sèvi tou de paran. Jwenn sipò pa feblès. Se sajès."},
  },
  fr:{
    0:{text:"La plupart de l'éducation des partenaires suppose une grossesse sans complications. Mais le diabète gestationnel, la prééclampsie, le travail prématuré, le repos au lit et la perte de grossesse sont beaucoup plus courants que la plupart des gens ne le savent. Ce guide aborde les complications dont personne ne veut parler."},
    3:{title:"Travail Prématuré et Préparation à l'USIN",parts:["En 2022, environ 1 bébé sur 10 né aux États-Unis est né avant 37 semaines de grossesse. Un séjour en unité de soins intensifs néonatals (USIN) peut être éprouvant pour les parents.","Avant 37 semaines, des contractions régulières, une pression dans le bassin, une douleur au bas du dos, une modification des pertes vaginales ou une fuite de liquide peuvent annoncer un travail prématuré. Si l’un de ces signes apparaît, aidez-la à obtenir des soins médicaux immédiatement. N’attendez pas qu’on vous rappelle.","En USIN, apprenez les noms des soignants, posez des questions pendant les visites et prenez des notes. Demandez quand le peau à peau est possible en toute sécurité. Demandez-lui comment elle se sent et aidez-la à trouver un soutien psychologique si elle le souhaite."]},
    6:{title:"État d'Esprit Haut Risque",text:"Une grossesse à haut risque nécessite un partenaire capable de rester calme quand l'information fait peur, de défendre constamment et de maintenir l'espoir sans nier la réalité. L'objectif n'est pas d'être sans peur. L'objectif est d'être présent et fonctionnel malgré la peur."},
    7:{title:"Trouver du Soutien",text:"La grossesse à haut risque et la perte de grossesse viennent avec des systèmes de soutien inadéquats. Pour les complications: demandez à votre prestataire une référence en travail social. Pour la perte de grossesse: The National Share Office (nationalshare.org) sert les deux parents. Trouver du soutien n'est pas une faiblesse. C'est de la sagesse."},
  },
};

const BACKGROUND = {
  en:[
    {value:"About 8%",label:"Gestational diabetes among U.S. women with a live birth (CDC, 2021)"},
    {value:"About 1 in 25",label:"U.S. pregnancies affected by preeclampsia (HHS)"},
    {value:"About 10% to 25%",label:"Miscarriage among women who know they are pregnant (MedlinePlus)"},
    {value:"4",label:"Languages"},
  ],
  es:[
    {value:"Aproximadamente el 8 %",label:"Diabetes gestacional en mujeres que dieron a luz a un bebé vivo en Estados Unidos (CDC, 2021)"},
    {value:"Aproximadamente 1 de cada 25",label:"Embarazos con preeclampsia en Estados Unidos (HHS)"},
    {value:"Alrededor del 10 % al 25 %",label:"Aborto espontáneo en mujeres que saben que están embarazadas (MedlinePlus)"},
    {value:"4",label:"Idiomas"},
  ],
  ht:[
    {value:"Anviwon 8 %",label:"Dyabèt gwosès pami fanm ki te akouche yon tibebe vivan Ozetazini (CDC, 2021)"},
    {value:"Anviwon 1 sou 25",label:"Gwosès kote manman an gen preyeklampsi Ozetazini (HHS)"},
    {value:"Anviwon 10 % rive 25 %",label:"Foskouch pami fanm ki konnen yo ansent (MedlinePlus)"},
    {value:"4",label:"Lang"},
  ],
  fr:[
    {value:"Environ 8 %",label:"Diabète gestationnel chez les femmes ayant donné naissance à un enfant vivant aux États-Unis (CDC, 2021)"},
    {value:"Environ 1 sur 25",label:"Grossesses touchées par la prééclampsie aux États-Unis (HHS)"},
    {value:"Environ 10 % à 25 %",label:"Fausses couches chez les femmes qui se savent enceintes (MedlinePlus)"},
    {value:"4",label:"Langues"},
  ],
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
  const kpis=BACKGROUND[lang];
  function renderChapter() {
    if (section === 3) {
    const labels = {
      en: ["What to know", "Signs to take seriously", "How you can help", "Ask the care team", "When can we join rounds and ask our questions?", "Background figures"],
      es: ["Qué saber", "Señales que hay que tomar en serio", "Cómo puedes ayudar", "Pregunta al equipo de atención", "¿Cuándo podemos participar en las rondas y hacer nuestras preguntas?", "Cifras de contexto"],
      fr: ["À savoir", "Signes à prendre au sérieux", "Comment aider", "À demander à l’équipe soignante", "Quand pouvons-nous assister à la visite et poser nos questions ?", "Chiffres de contexte"],
      ht: ["Sa pou w konnen", "Siy pou w pran oserye", "Kijan ou ka ede", "Mande ekip swen an", "Kilè nou ka patisipe nan vizit ekip la epi poze kesyon nou yo?", "Chif pou bay kontèks"],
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
        <dl className="space-y-1 pb-2">{kpis.slice(0,3).map(k=><div key={k.label} className="flex flex-wrap items-baseline gap-2"><dt className="text-sm">{k.label}</dt><dd className="font-semibold">{k.value}</dd></div>)}</dl>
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
