import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["Why This Is Your Job","Managing Family Excitement","Setting Visitor Boundaries","Responding to Advice","Cultural Traditions & Respect","Building the Postpartum Village","When Family Becomes Stress","Your Village Checklist"],
  es:["Por Qué Esto Es Tu Trabajo","Manejar la Emoción Familiar","Establecer Límites de Visitas","Responder a los Consejos","Tradiciones Culturales y Respeto","Construyendo el Pueblo Postparto","Cuando la Familia Se Convierte en Estrés","Tu Lista del Pueblo"],
  ht:["Poukisa Sa Se Travay Ou","Jere Eksite Fanmiy","Mete Limit Vizitè","Reponn Konsèy","Tradisyon Kiltirèl ak Respè","Konstwi Vilaj Apre Akouchman","Lè Fanmiy Vin Estrès","Lis Vilaj Ou"],
  fr:["Pourquoi C'est Votre Travail","Gérer l'Enthousiasme Familial","Établir des Limites de Visites","Répondre aux Conseils","Traditions Culturelles et Respect","Construire le Village Post-partum","Quand la Famille Devient du Stress","Votre Liste du Village"],
};


const VISITORS={
  en:{title:"Setting Visitor Boundaries  -  and Actually Enforcing Them",
    intro:"Ask her what kind of visits would help her rest and feel supported. Agree on limits together, then offer to share them with both families.",
    rules:[
      {rule:"Ask when she wants visitors",detail:"She might welcome help right away or want quiet time for rest, feeding and bonding. Follow her lead if that changes."},
      {rule:"Visitors must be invited  -  they do not drop by",detail:"No unannounced visits. Period. This applies to your parents, her parents, and your best friend. Unannounced visitors in the postpartum period disrupt feeding, sleep, and recovery."},
      {rule:"Visit length is determined by her  -  not by the visitor",detail:"Know in advance what she wants. Communicate it clearly. If someone has been there an hour and she looks exhausted, you say: 'We need to let her rest. Thank you for coming.'"},
      {rule:"Visitors hold the baby only if she is comfortable with it",detail:"She decides who holds her baby and when. If she wants the baby held, that is her choice. If she wants to keep the baby, that is also her choice."},
      {rule:"No visitors when she is breastfeeding unless she has invited them",detail:"Breastfeeding in the postpartum period is private time by default unless she says otherwise."},
    ],
    scripts:[
      {situation:"Grandparent wants to visit the same day of discharge",script:"We would love to have you soon. She needs a few days to recover and get settled. Can we plan something for next week?"},
      {situation:"Visitor has been there two hours and she is exhausted",script:"It has been so good to see you. We need to let her rest  -  new mama needs her sleep. We will reach out soon to plan the next visit."},
      {situation:"Family member gives unsolicited parenting advice",script:"We appreciate that. We are figuring out what works for us and will reach out if we need guidance."},
      {situation:"Someone wants to hold the baby and she is uncomfortable",script:"She is keeping the baby close right now. You will have plenty of time soon."},
    ],
    discussion:"Have you and she agreed on a visitor policy? Have you communicated it to both families? Who is the person most likely to violate it and how will you handle that?",
  },
  es:{title:"Establecer Límites de Visitas  -  y Realmente Hacerlos Cumplir",
    intro:"Pregúntale qué tipo de visitas le permitirían descansar y sentirse apoyada. Acuerden los límites y ofrécete a comunicárselos a ambas familias.",
    rules:[
      {rule:"Pregúntale cuándo quiere recibir visitas",detail:"Tal vez quiera ayuda desde el principio o prefiera estar tranquila para descansar, alimentar al bebé y conocerlo. Respeta su decisión si cambia de opinión."},
      {rule:"Los visitantes deben ser invitados  -  no llegan sin avisar",detail:"Sin visitas sin anunciar. Esto aplica a tus padres, sus padres y tu mejor amigo."},
      {rule:"La duración de la visita la determina ella  -  no el visitante",detail:"Conoce de antemano lo que ella quiere. Si alguien ha estado una hora y ella parece agotada, tú dices: 'Necesitamos dejarla descansar.'"},
      {rule:"Los visitantes carguen al bebé solo si ella está cómoda",detail:"Ella decide quién carga a su bebé y cuándo."},
      {rule:"Sin visitantes cuando está amamantando a menos que ella los haya invitado",detail:"La lactancia en el período postparto es tiempo privado por defecto."},
    ],
    scripts:[
      {situation:"El abuelo quiere visitar el mismo día del alta",script:"Nos encantaría tenerte pronto. Necesita unos días para recuperarse. ¿Podemos planear algo para la próxima semana?"},
      {situation:"El visitante lleva dos horas y ella está agotada",script:"Ha sido muy bueno verte. Necesitamos dejarla descansar. Nos comunicaremos pronto para planear la próxima visita."},
      {situation:"Un familiar da consejos no solicitados",script:"Lo apreciamos. Estamos descubriendo qué funciona para nosotros y te contactaremos si necesitamos orientación."},
      {situation:"Alguien quiere cargar al bebé y ella está incómoda",script:"Está manteniendo al bebé cerca ahora mismo. Tendrás mucho tiempo pronto."},
    ],
    discussion:"¿Han acordado tú y ella una política de visitas? ¿Se la has comunicado a ambas familias? ¿Quién es la persona que más probablemente la viole y cómo lo manejarás?",
  },
  ht:{title:"Mete Limit Vizitè  -  epi Reyèlman Aplike Yo",
    intro:"Mande l ki kalite vizit ki ta ede l repoze epi santi li jwenn sipò. Mete nou dakò sou limit yo epi ofri pou w fè toude fanmi yo konnen yo.",
    rules:[
      {rule:"Mande l ki lè li ta renmen resevwa vizit",detail:"Li ka anvi jwenn èd tousuit oswa li ka bezwen trankilite pou l repoze, bay tibebe a manje epi pase tan avè l. Respekte chwa li si li chanje lide."},
      {rule:"Vizitè dwe envite  -  yo pa vin san avètisman",detail:"Pa gen vizit san avètisman. Sa aplike pou paran ou, paran li, ak pi bon zanmi ou."},
      {rule:"Dire vizit la detèmine pa li  -  pa pa vizitè a",detail:"Si yon moun la depi yon èdtan epi li parèt epwize, ou di: 'Nou bezwen kite li repoze.'"},
      {rule:"Vizitè kenbe bebe a sèlman si li konfòtab",detail:"Li deside ki moun ki kenbe bebe li ak ki lè."},
      {rule:"Pa gen vizitè lè li ap bay tete sof si li te envite yo",detail:"Bay tete nan peryòd apre akouchman se tan prive pa defò."},
    ],
    scripts:[
      {situation:"Granparan vle vizite menm jou soti lopital",script:"Nou ta renmen genyen ou byento. Li bezwen kèk jou pou rekipere. Eske nou ka planifye yon bagay pou semèn pwochèn?"},
      {situation:"Vizitè la depi de èdtan epi li epwize",script:"Sa te trè bon pou wè ou. Nou bezwen kite li repoze. N ap kontakte ou byento pou planifye pwochen vizit la."},
      {situation:"Yon manm fanmiy bay konsèy ki pa mande",script:"Nou apresye sa. Nou ap jwenn sa ki travay pou nou epi n ap kontakte ou si nou bezwen gidans."},
      {situation:"Yon moun vle kenbe bebe a epi li inkonfortab",script:"Li ap kenbe bebe a pre kounye a. Ou pral gen anpil tan byento."},
    ],
    discussion:"Eske ou ak li te dakò sou yon politik vizitè? Eske ou te kominike li bay tou de fanmiy? Ki moun ki pi pral vyole li epi kòman ou pral jere sa?",
  },
  fr:{title:"Établir des Limites de Visites  -  et les Faire Respecter",
    intro:"Demandez-lui quelles visites lui permettraient de se reposer et de se sentir soutenue. Fixez ensemble des limites et proposez de les communiquer aux deux familles.",
    rules:[
      {rule:"Demandez-lui quand elle souhaite recevoir des visites",detail:"Elle peut avoir envie d’aide dès le début ou préférer du calme pour se reposer, nourrir le bébé et faire sa connaissance. Respectez son choix si elle change d’avis."},
      {rule:"Les visiteurs doivent être invités  -  ils ne passent pas sans prévenir",detail:"Pas de visites sans prévenir. Cela s'applique à vos parents, ses parents et votre meilleur ami."},
      {rule:"La durée de la visite est déterminée par elle  -  pas par le visiteur",detail:"Si quelqu'un est là depuis une heure et qu'elle semble épuisée, vous dites: 'Nous devons la laisser se reposer.'"},
      {rule:"Les visiteurs portent le bébé seulement si elle est à l'aise",detail:"Elle décide qui porte son bébé et quand."},
      {rule:"Pas de visiteurs quand elle allaite sauf si elle les a invités",detail:"L'allaitement en période post-partum est du temps privé par défaut."},
    ],
    scripts:[
      {situation:"Les grands-parents veulent visiter le jour même de la sortie",script:"Nous aimerions vous voir bientôt. Elle a besoin de quelques jours pour récupérer. Pouvons-nous planifier quelque chose pour la semaine prochaine?"},
      {situation:"Le visiteur est là depuis deux heures et elle est épuisée",script:"C'était si bon de vous voir. Nous devons la laisser se reposer. Nous vous contacterons bientôt pour planifier la prochaine visite."},
      {situation:"Un membre de la famille donne des conseils non sollicités",script:"Nous l'apprécions. Nous trouvons ce qui fonctionne pour nous et nous vous contacterons si nous avons besoin de conseils."},
      {situation:"Quelqu'un veut tenir le bébé et elle est mal à l'aise",script:"Elle garde le bébé près d'elle pour l'instant. Vous aurez amplement le temps bientôt."},
    ],
    discussion:"Vous êtes-vous mis d'accord sur une politique de visites? L'avez-vous communiquée aux deux familles? Qui est la personne la plus susceptible de la violer et comment allez-vous gérer cela?",
  },
};

const ADVICE={
  en:{title:"Responding to Unsolicited Advice  -  Without Starting a War",
    intro:"New parents receive an avalanche of unsolicited advice  -  from both families, from strangers, from social media. Most of it comes from love. None of it was asked for. Your job as the buffer is to intercept, redirect, and protect her from having to manage other people's feelings on top of her recovery.",
    types:[
      {type:"The safety contradiction",example:"'We put you on your stomach to sleep and you were fine.'",response:"'Guidelines have changed a lot since then. We are following what our pediatrician recommended.'"},
      {type:"The feeding pressure",example:"'You should give the baby formula so you can rest' or 'You should only breastfeed.'",response:"'She is working with her provider and a lactation consultant on feeding. It is going well.'"},
      {type:"The schedule instruction",example:"'You need to get that baby on a schedule' or 'You are holding the baby too much.'",response:"'We are figuring out what works for our family. Thanks for thinking of us.'"},
      {type:"The comparison",example:"'My kids turned out fine and I never did any of that' or 'Your sister never had a problem with this.'",response:"'Every family is different. This is what is working for us.'"},
      {type:"The criticism of her",example:"'She seems tired' or 'She should be doing more.'",response:"'She just had a baby. She is doing exactly what she should be doing  -  recovering.'"},
    ],
    your_rule:"You intercept it before it reaches her. If advice is directed at her, you respond first. You are the buffer. She is recovering from birth and learning to be a parent. She should not also have to manage other people's feelings about her parenting.",
    discussion:"Who in your family is most likely to give unsolicited advice? Have you and she agreed on how to handle it? Have you practiced your responses?",
  },
  es:{title:"Responder a los Consejos No Solicitados  -  Sin Comenzar una Guerra",
    intro:"Los nuevos padres reciben una avalancha de consejos no solicitados. Tu trabajo como amortiguador es interceptar, redirigir y protegerla de tener que gestionar los sentimientos de otras personas además de su recuperación.",
    types:[
      {type:"La contradicción de seguridad",example:"'Te pusimos boca abajo a dormir y estabas bien.'",response:"'Las pautas han cambiado mucho desde entonces. Seguimos lo que recomendó nuestro pediatra.'"},
      {type:"La presión sobre la alimentación",example:"'Deberías dar fórmula para que puedas descansar' o 'Solo deberías amamantar.'",response:"'Está trabajando con su proveedor y una consultora de lactancia sobre la alimentación.'"},
      {type:"La instrucción sobre horarios",example:"'Necesitas poner a ese bebé en un horario' o 'Estás cargando demasiado al bebé.'",response:"'Estamos descubriendo qué funciona para nuestra familia. Gracias por pensar en nosotros.'"},
      {type:"La comparación",example:"'Mis hijos crecieron bien y nunca hice nada de eso.'",response:"'Cada familia es diferente. Esto es lo que está funcionando para nosotros.'"},
      {type:"La crítica hacia ella",example:"'Parece cansada' o 'Debería estar haciendo más.'",response:"'Acaba de tener un bebé. Está haciendo exactamente lo que debería estar haciendo: recuperándose.'"},
    ],
    your_rule:"Tú lo interceptas antes de que llegue a ella. Si el consejo va dirigido a ella, tú respondes primero. Eres el amortiguador.",
    discussion:"¿Quién en tu familia es más probable que dé consejos no solicitados? ¿Han acordado cómo manejarlo? ¿Has practicado tus respuestas?",
  },
  ht:{title:"Reponn Konsèy Ki Pa Mande  -  San Kòmanse yon Gè",
    intro:"Nouvo paran resevwa yon avalanche konsèy ki pa mande. Travay ou kòm tanpon se entèsepte, redirijye, ak pwoteje li pou li pa bezwen jere santi lòt moun anplis rekiperasyon li.",
    types:[
      {type:"Kontradeksyon sekirite",example:"'Nou mete ou sou vant pou dòmi epi ou te an fòm.'",response:"'Gid yo chanje anpil depi lè sa a. Nou ap swiv sa pedyat nou rekòmande.'"},
      {type:"Presyon sou manje",example:"'Ou ta dwe bay fòmil pou ou ka repoze' oswa 'Ou ta dwe sèlman bay tete.'",response:"'Li ap travay ak pwofesyonèl li ak yon konseyès alètman sou manje.'"},
      {type:"Enstriksyon sou orè",example:"'Ou bezwen mete bebe sa a sou yon orè' oswa 'Ou kenbe bebe a twòp.'",response:"'Nou ap jwenn sa ki travay pou fanmiy nou. Mèsi pou panse a nou.'"},
      {type:"Konparezon",example:"'Timoun mwen yo grandi an fòm epi mwen pa t janm fè okenn bagay sa yo.'",response:"'Chak fanmiy diferan. Sa a se sa k ap travay pou nou.'"},
      {type:"Kritik sou li",example:"'Li parèt fatige' oswa 'Li ta dwe fè plis.'",response:"'Li sot fè yon bebe. Li ap fè egzakteman sa li ta dwe fè  -  rekipere.'"},
    ],
    your_rule:"Ou entèsepte li anvan li rive jwenn li. Si konsèy a dirije ba li, ou reponn an premye. Ou se tanpon an.",
    discussion:"Ki moun nan fanmiy ou ki pi pral bay konsèy ki pa mande? Eske ou ak li te dakò sou kòman pou jere sa? Eske ou pratike repons ou yo?",
  },
  fr:{title:"Répondre aux Conseils Non Sollicités  -  Sans Déclencher une Guerre",
    intro:"Les nouveaux parents reçoivent une avalanche de conseils non sollicités. Votre travail en tant que tampon est d'intercepter, de rediriger et de la protéger de devoir gérer les sentiments des autres en plus de sa récupération.",
    types:[
      {type:"La contradiction de sécurité",example:"'Nous te mettions sur le ventre pour dormir et tu allais bien.'",response:"'Les recommandations ont beaucoup changé depuis. Nous suivons ce que notre pédiatre a recommandé.'"},
      {type:"La pression sur l'alimentation",example:"'Tu devrais donner du lait infantile pour pouvoir te reposer' ou 'Tu devrais seulement allaiter.'",response:"'Elle travaille avec son prestataire et une consultante en lactation sur l'alimentation.'"},
      {type:"L'instruction sur les horaires",example:"'Tu dois mettre ce bébé sur un horaire' ou 'Tu portes trop le bébé.'",response:"'Nous trouvons ce qui fonctionne pour notre famille. Merci de penser à nous.'"},
      {type:"La comparaison",example:"'Mes enfants ont bien grandi et je n'ai jamais fait rien de tout ça.'",response:"'Chaque famille est différente. C'est ce qui fonctionne pour nous.'"},
      {type:"La critique d'elle",example:"'Elle semble fatiguée' ou 'Elle devrait en faire plus.'",response:"'Elle vient d'avoir un bébé. Elle fait exactement ce qu'elle devrait faire  -  récupérer.'"},
    ],
    your_rule:"Vous l'interceptez avant qu'il ne l'atteigne. Si le conseil est adressé à elle, vous répondez en premier. Vous êtes le tampon.",
    discussion:"Qui dans votre famille est le plus susceptible de donner des conseils non sollicités? Vous êtes-vous mis d'accord sur la façon de les gérer? Avez-vous pratiqué vos réponses?",
  },
};

const VILLAGE={
  en:{title:"Building the Postpartum Village Before You Need It",
    intro:"The village does not assemble itself. It is recruited, organized, and activated intentionally  -  before the birth, while you have the energy to do it. Families who try to build their support network in the fourth trimester are doing it during the hardest possible time.",
    categories:[
      {cat:"Practical Help",color:"green",people:["Someone who can make and deliver food  -  2-3 people committed to specific days","Someone who can do a load of laundry or dishes without needing direction","Someone who can run errands or pick up groceries","Someone who can watch older children if you have them"]},
      {cat:"Emotional Support for Her",color:"purple",people:["One or two friends she can be honest with  -  not just supportive, but honest","A therapist or counselor she has already met with before the birth if possible","Other new mothers at similar stages  -  a mom group, a birth cohort"]},
      {cat:"Professional Support",color:"teal",people:["A pediatrician selected before birth, with a first appointment scheduled","A lactation consultant identified and contacted before birth","A postpartum doula if the budget allows  -  even a few visits make a significant difference","Her OB or midwife's after-hours contact information saved in both your phones"]},
      {cat:"Your Support",color:"blue",people:["One person you can be honest with about how you are doing  -  not just how she is doing","A new father or partner in a similar stage you can talk to","Access to mental health support if needed","Physical help: someone who can take a shift so you can sleep"]},
    ],
    meal_train:"A meal train is a schedule for friends and family to bring food on different days. Before the birth, ask someone to coordinate it so she doesn’t have to. You can use a shared calendar or a site such as mealtrain.com or TakeThemAMeal.com.",
    discussion:"Who is in your village right now? Who needs to be added? What has been the hardest support to find? Who can coordinate the meal train?",
  },
  es:{title:"Construyendo el Pueblo Postparto Antes de Necesitarlo",
    intro:"El pueblo no se ensambla solo. Se recluta, organiza y activa intencionalmente  -  antes del nacimiento, mientras tienes la energía para hacerlo.",
    categories:[
      {cat:"Ayuda Práctica",color:"green",people:["Alguien que pueda hacer y entregar comida  -  2-3 personas comprometidas en días específicos","Alguien que pueda hacer una carga de ropa o platos sin necesitar dirección","Alguien que pueda hacer recados o comprar comestibles","Alguien que pueda cuidar a niños mayores si los tienes"]},
      {cat:"Apoyo Emocional para Ella",color:"purple",people:["Una o dos amigas con las que pueda ser honesta","Un terapeuta o consejero que ya haya visitado antes del nacimiento si es posible","Otras nuevas madres en etapas similares"]},
      {cat:"Apoyo Profesional",color:"teal",people:["Un pediatra seleccionado antes del nacimiento","Una consultora de lactancia identificada antes del nacimiento","Una doula postparto si el presupuesto lo permite","Información de contacto fuera de horario de su OB guardada en ambos teléfonos"]},
      {cat:"Tu Apoyo",color:"blue",people:["Una persona con la que puedas ser honesto sobre cómo estás tú","Un nuevo padre en una etapa similar con quien puedas hablar","Acceso a apoyo de salud mental si es necesario","Ayuda física: alguien que pueda tomar un turno para que puedas dormir"]},
    ],
    meal_train:"Organicen turnos para que sus familiares y amigos les lleven comida en días distintos. Antes del nacimiento, pídele a alguien que coordine los turnos para que ella no tenga que hacerlo. Pueden usar un calendario compartido o un sitio como mealtrain.com o TakeThemAMeal.com.",
    discussion:"¿Con quién cuentas ahora? ¿A quién más podrías pedirle ayuda? ¿Qué apoyo ha sido más difícil de encontrar? ¿Quién puede coordinar los turnos para llevarles comida?",
  },
  ht:{title:"Konstwi Vilaj Apre Akouchman Anvan Ou Bezwen Li",
    intro:"Vilaj la pa asanble tèt li. Li rekrite, òganize, epi aktive entansyonèlman  -  anvan akouchman, pandan ou gen enèji pou fè sa.",
    categories:[
      {cat:"Èd Pratik",color:"green",people:["Yon moun ki ka fè ak livrezon manje  -  2-3 moun angaje nan jou espesifik","Yon moun ki ka fè yon chaj rad oswa plat san bezwen direksyon","Yon moun ki ka fè komisyon oswa achte pwovizyon","Yon moun ki ka veye pi gran timoun si ou genyen"]},
      {cat:"Sipò Emosyonèl pou Li",color:"purple",people:["Youn oswa de zanmi li ka onèt avèk  -  pa sèlman sipòtif, men onèt","Yon terapis oswa konseyè li te deja rankontre anvan akouchman si posib","Lòt nouvo manman nan etap ki sanble"]},
      {cat:"Sipò Pwofesyonèl",color:"teal",people:["Yon pedyat chwazi anvan akouchman","Yon konseyès alètman idantifye anvan akouchman","Yon doula apre akouchman si bidjè pèmèt","Enfòmasyon kontak apre-èd OB li sovgadè nan tou de telefòn nou yo"]},
      {cat:"Sipò Pa Ou",color:"blue",people:["Yon moun ou ka onèt avèk sou kòman ou ye  -  pa sèlman kòman li ye","Yon nouvo papa nan etap ki sanble ou ka pale avèk","Aksè nan sipò sante mantal si nesesè","Èd fizik: yon moun ki ka pran yon travay pou ou ka dòmi"]},
    ],
    meal_train:"Fè yon orè pou fanmi ak zanmi pote manje pou nou chak moun nan jou pa yo. Anvan akouchman an, mande yon moun òganize sa pou se pa li ki gen pou fè l. Nou ka sèvi ak yon kalandriye nou pataje oswa yon sit tankou mealtrain.com oswa TakeThemAMeal.com.",
    discussion:"Sou kiyès ou ka konte kounye a? Kiyès ankò ou ta ka mande èd? Ki sipò ki te pi difisil pou w jwenn? Kiyès ki ka òganize orè pou moun pote manje pou nou?",
  },
  fr:{title:"Construire le Village Post-partum Avant d'en Avoir Besoin",
    intro:"Le village ne s'assemble pas tout seul. Il est recruté, organisé et activé intentionnellement  -  avant la naissance, pendant que vous avez l'énergie pour le faire.",
    categories:[
      {cat:"Aide Pratique",color:"green",people:["Quelqu'un qui peut cuisiner et livrer de la nourriture  -  2-3 personnes engagées pour des jours spécifiques","Quelqu'un qui peut faire une lessive ou la vaisselle sans avoir besoin de direction","Quelqu'un qui peut faire des courses ou acheter des provisions","Quelqu'un qui peut surveiller les enfants plus âgés si vous en avez"]},
      {cat:"Soutien Émotionnel pour Elle",color:"purple",people:["Une ou deux amies avec qui elle peut être honnête  -  pas seulement de soutien, mais honnêtes","Un thérapeute ou conseiller qu'elle a déjà rencontré avant la naissance si possible","D'autres nouvelles mères à des étapes similaires"]},
      {cat:"Soutien Professionnel",color:"teal",people:["Un pédiatre sélectionné avant la naissance","Une consultante en lactation identifiée avant la naissance","Une doula post-partum si le budget le permet","Les coordonnées d'urgence de son OB sauvegardées dans les deux téléphones"]},
      {cat:"Votre Soutien",color:"blue",people:["Une personne avec qui vous pouvez être honnête sur comment vous allez  -  pas seulement elle","Un nouveau père à une étape similaire avec qui vous pouvez parler","Accès au soutien en santé mentale si nécessaire","Aide physique: quelqu'un qui peut prendre un quart pour que vous puissiez dormir"]},
    ],
    meal_train:"Famille et amis peuvent se relayer pour vous apporter des repas. Avant la naissance, demandez à quelqu’un de coordonner les livraisons pour qu’elle n’ait pas à s’en charger. Vous pouvez utiliser un calendrier partagé ou un site comme mealtrain.com ou TakeThemAMeal.com.",
    discussion:"Sur qui pouvez-vous compter aujourd’hui ? À qui d’autre pourriez-vous demander de l’aide ? Quel soutien a été le plus difficile à trouver ? Qui peut coordonner les livraisons de repas ?",
  },
};

function DiscBox({text}){return <Reflection text={text}/>;}

function SecVisitors({lang,C}){
  const d=VISITORS[lang];
  const [open,setOpen]=useState(null);
  return <div>
    <div style={{background:C.accent+"0d",border:"1px solid "+C.accent+"28",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    {d.rules.map((r,i)=>{
      const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{r.rule}</Disclosure>
        {isOpen&&<p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:"12px 0 0",paddingTop:12,borderTop:"1px solid "+C.teal+"20"}}>{r.detail}</p>}
      </div>;
    })}
    <div style={{fontSize:13,color:C.faint,fontFamily:"inherit",letterSpacing:"0.15em",marginTop:20,marginBottom:12}}><GuideText>SCRIPTS TO HAVE READY</GuideText></div>
    {d.scripts.map((s,i)=><div key={i} style={{background:C.cardAlt,border:"1px solid "+C.border,borderRadius:12,padding:14,marginBottom:10}}>
      <div style={{fontSize:13,color:C.faint,fontFamily:"inherit",marginBottom:6}}>WHEN: {s.situation}</div>
      <div style={{background:C.green+"0d",border:"1px solid "+C.green+"22",borderRadius:8,padding:"10px 12px"}}>
        <div style={{fontSize:13,color:C.green,fontFamily:"inherit",marginBottom:5}}><GuideText>SAY</GuideText></div>
        <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0,fontStyle:"italic"}}>{s.script}</p>
      </div>
    </div>)}
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecAdvice({lang,C}){
  const d=ADVICE[lang];
  return <div>
    <div style={{background:C.orange+"0d",border:"1px solid "+C.orange+"25",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    {d.types.map((t,i)=><div key={i} style={{marginBottom:12}}>
      <div style={{background:C.red+"08",border:"1px solid "+C.red+"20",borderRadius:"12px 12px 0 0",padding:"10px 14px"}}>
        <div style={{fontSize:13,color:C.faint,fontFamily:"inherit",marginBottom:4}}>{t.type.toUpperCase()}</div>
        <p style={{fontSize:16,color:C.muted,fontStyle:"italic",margin:0}}>{t.example}</p>
      </div>
      <div style={{background:C.green+"08",border:"1px solid "+C.green+"20",borderTopWidth:0,borderRadius:"0 0 12px 12px",padding:"10px 14px"}}>
        <div style={{fontSize:13,color:C.green,fontFamily:"inherit",marginBottom:4}}><GuideText>YOUR RESPONSE</GuideText></div>
        <p style={{fontSize:16,color:C.muted,lineHeight:1.6,margin:0,fontStyle:"italic"}}>{t.response}</p>
      </div>
    </div>)}
    <div style={{background:C.accent+"0a",border:"1px solid "+C.accent+"22",borderRadius:12,padding:14,marginBottom:14}}>
      <div style={{fontSize:13,color:C.accent,fontFamily:"inherit",marginBottom:6}}><GuideText>YOUR RULE</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.your_rule}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecVillage({lang,C}){
  const d=VILLAGE[lang];
  const [open,setOpen]=useState(null);
  const cm={green:C.green,purple:C.purple,teal:C.teal,blue:C.blue};
  return <div>
    <div style={{background:C.teal+"0d",border:"1px solid "+C.teal+"25",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    {d.categories.map((cat,i)=>{
      const clr=cm[cat.color]; const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{cat.cat}</Disclosure>
        {isOpen&&<div style={{marginTop:14,paddingTop:14,borderTop:"1px solid "+clr+"20"}}>
          {cat.people.map((p,j)=><div key={j} style={{display:"flex",gap:8,marginBottom:7}}>
            <div style={{width:4,height:4,borderRadius:"50%",background:clr,flexShrink:0,marginTop:5}}/>
            <span style={{fontSize:16,color:C.muted,lineHeight:1.55}}>{p}</span>
          </div>)}
        </div>}
      </div>;
    })}
    <div style={{background:C.gold+"0a",border:"1px solid "+C.gold+"22",borderRadius:12,padding:14,marginBottom:14}}>
      <div style={{fontSize:13,color:C.gold,fontFamily:"inherit",marginBottom:6}}><GuideText>MEAL TRAIN</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.meal_train}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

const GENERIC_G10={
  en:{
    0:{icon:"🏘️",text:"Most of the burden of managing family expectations, setting visitor boundaries, receiving unsolicited advice, and building a postpartum support network falls on the birthing person by default. This is unfair and unsustainable. This guide equips you to take that load. You become the buffer, the scheduler, the boundary enforcer, and the village architect. When you do this well, she can focus on recovering and bonding. When you do not, she manages her own recovery AND everyone else's feelings simultaneously."},
    1:{icon:"🎉",title:"Managing Family Excitement",text:"Family excitement about a new baby is beautiful and also relentless. Your job is to channel it productively. Create specific ways for excited family members to help: sign up for a meal, offer to do laundry on a specific date, watch older children for a specific window. This redirects energy from dropping by and holding the baby into actual support. Acknowledge the excitement genuinely and then give it a job."},
    4:{icon:"🌍",title:"Cultural Traditions and Respect",text:"Many families have cultural traditions around birth and postpartum that carry deep meaning  -  confinement periods, specific foods, visitors who come to support not socialize, rituals that honor the new mother. These traditions deserve respect and exploration. Ask both of your families what matters to them. Share what you discover with each other. Look for the overlap between cultural practice and evidence-based care. When there is tension, have the conversation openly rather than dismissing either side."},
    6:{icon:"⚡",title:"When Family Becomes a Source of Stress",text:"Sometimes family presence is not supportive  -  it is additional work. A parent who criticizes, a sibling who needs reassurance, an in-law who takes over. When this happens your job is not to manage her relationship with her family for her. It is to reduce your family's impact on her. Limit visits when she says she is tired. Intercept difficult relatives before they reach her. If someone has repeatedly caused stress, it is appropriate to limit access temporarily. Protecting her is not keeping family away. It is ensuring that contact happens on terms that support her recovery."},
    7:{icon:"✅",title:"Your Village Checklist",text:"Before the birth: Who brings meals and on which days? Who has agreed to be on call for specific tasks? Is the pediatrician selected and the first appointment scheduled? Is the lactation consultant identified? Is the meal train set up? Does your family know the visitor policy? Does her family know the visitor policy? Do both of your phones have the after-hours number for her provider? Do you have a therapist or support person of your own identified? If you cannot answer yes to most of these: start there."},
  },
  es:{
    0:{icon:"🏘️",text:"La mayor parte de la carga de gestionar las expectativas familiares, establecer límites de visitas, recibir consejos no solicitados y construir una red de apoyo postparto recae sobre la persona que da a luz por defecto. Esta guía te equipa para asumir esa carga."},
    1:{icon:"🎉",title:"Manejar la Emoción Familiar",text:"Crea formas específicas para que los miembros de la familia emocionados ayuden: inscribirse para una comida, ofrecer hacer la ropa en una fecha específica, cuidar a niños mayores por un tiempo específico. Esto redirige la energía hacia apoyo real."},
    4:{icon:"🌍",title:"Tradiciones Culturales y Respeto",text:"Muchas familias tienen tradiciones culturales en torno al nacimiento y el postparto que tienen un significado profundo  -  períodos de reposo, alimentos específicos, rituales que honran a la nueva madre. Estas tradiciones merecen respeto y exploración. Pregunta a ambas familias qué les importa."},
    6:{icon:"⚡",title:"Cuando la Familia Se Convierte en Estrés",text:"A veces la presencia familiar no es de apoyo  -  es trabajo adicional. Cuando esto sucede, tu trabajo es reducir el impacto de tu familia en ella. Protegerla no es mantener a la familia alejada. Es asegurar que el contacto ocurra en términos que apoyen su recuperación."},
    7:{icon:"✅",title:"Tu Lista del Pueblo",text:"Antes del nacimiento: ¿Quién les llevará comida y qué días? ¿Quién ha aceptado estar disponible cuando necesiten ayuda con tareas concretas? ¿Ya eligieron al pediatra y programaron la primera cita? ¿Saben a qué especialista en lactancia acudir? ¿Ya organizaron los turnos para llevarles comida? ¿Conoce tu familia lo que acordaron sobre las visitas? ¿Lo sabe la familia de ella? ¿Guardaron en ambos teléfonos el número para contactar a su equipo de salud fuera del horario de atención? ¿Tienes un terapeuta o una persona de apoyo para ti? Empieza por las preguntas que aún no puedes responder."},
  },
  ht:{
    0:{icon:"🏘️",text:"Pifò chaj jere atant fanmiy, mete limit vizitè, resevwa konsèy ki pa mande, ak konstwi yon rezo sipò apre akouchman tonbe sou moun ki akouche pa defò. Gid sa a ekipe ou pou pran chaj sa a."},
    1:{icon:"🎉",title:"Jere Eksite Fanmiy",text:"Kreye fason espesifik pou manm fanmiy eksite ede: enskri pou yon repa, ofri pou fè rad nan yon dat espesifik, siveye pi gran timoun pou yon fenèt espesifik. Sa redirijye enèji nan sipò reyèl."},
    4:{icon:"🌍",title:"Tradisyon Kiltirèl ak Respè",text:"Anpil fanmiy gen tradisyon kiltirèl otou akouchman ak apre akouchman ki gen siyifikasyon pwofon  -  peryòd klotiraj, manje espesifik, rityèl ki onore nouvo manman. Tradisyon sa yo merite respè ak eksplorasyon."},
    6:{icon:"⚡",title:"Lè Fanmiy Vin Estrès",text:"Pafwa prezans fanmiy pa sipòtif  -  se travay siplemantè. Lè sa rive, travay ou se diminye enpak fanmiy ou sou li. Pwoteje li pa kenbe fanmiy lwen. Se asire kontak rive nan tèm ki sipòte rekiperasyon li."},
    7:{icon:"✅",title:"Lis Vilaj Ou",text:"Anvan akouchman an: Kiyès k ap pote manje pou nou e ki jou? Kiyès ki dakò rete disponib pou travay nou ka rele l vin fè? Èske nou chwazi pedyat la epi nou pran premye randevou a? Èske nou konnen ki espesyalis nan bay tete nou ka kontakte? Èske nou deja òganize orè pou moun pote manje? Èske fanmi pa w konnen sa nou deside pou vizit yo? Èske fanmi pa l konnen sa tou? Èske nou mete nimewo pou rele ekip swen li lè klinik la fèmen nan toude telefòn nou yo? Èske w gen yon terapis oswa yon moun pou soutni w tou? Kòmanse ak kesyon ou poko ka reponn yo."},
  },
  fr:{
    0:{icon:"🏘️",text:"La majeure partie du fardeau de gérer les attentes familiales, d'établir des limites de visites, de recevoir des conseils non sollicités et de construire un réseau de soutien post-partum incombe par défaut à la personne qui accouche. Ce guide vous équipe pour prendre cette charge."},
    1:{icon:"🎉",title:"Gérer l'Enthousiasme Familial",text:"Créez des façons spécifiques pour les membres de la famille enthousiastes d'aider: s'inscrire pour un repas, offrir de faire la lessive à une date précise, surveiller les enfants plus âgés pour une fenêtre spécifique. Cela redirige l'énergie vers un vrai soutien."},
    4:{icon:"🌍",title:"Traditions Culturelles et Respect",text:"De nombreuses familles ont des traditions culturelles autour de la naissance et du post-partum qui ont une signification profonde  -  périodes de confinement, aliments spécifiques, rituels honorant la nouvelle mère. Ces traditions méritent respect et exploration."},
    6:{icon:"⚡",title:"Quand la Famille Devient du Stress",text:"Parfois la présence familiale n'est pas soutenante  -  c'est du travail supplémentaire. Quand cela se produit, votre travail est de réduire l'impact de votre famille sur elle. La protéger ne signifie pas éloigner la famille. C'est s'assurer que le contact se fait dans des conditions qui soutiennent sa récupération."},
    7:{icon:"✅",title:"Votre Liste du Village",text:"Avant la naissance : Qui vous apportera des repas et quels jours ? Qui a accepté de se rendre disponible sur demande pour des tâches précises ? Avez-vous choisi un pédiatre et fixé le premier rendez-vous ? Savez-vous à qui vous adresser pour des conseils en lactation ? Le calendrier des livraisons de repas est-il prêt ? Votre famille connaît-elle vos souhaits pour les visites ? La sienne les connaît-elle aussi ? Avez-vous enregistré sur vos deux téléphones le numéro de son équipe soignante à appeler en dehors des heures de consultation ? Avez-vous un thérapeute ou une personne de confiance pour vous soutenir, vous aussi ? Commencez par les questions encore sans réponse."},
  },
};

export default function PartnerVillageGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }){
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
  const g=GENERIC_G10[lang]||GENERIC_G10.en;
  const kpis=[
    {label:{en:"Visits",es:"Visitas",ht:"Vizit",fr:"Visites"}[lang],value:{en:"Ask when she’s ready",es:"Pregúntale cuándo está lista",ht:"Mande l ki lè li pare",fr:"Demandez-lui quand elle sera prête"}[lang]},
    {label:{en:"Meals",es:"Comidas",ht:"Repa",fr:"Repas"}[lang],value:{en:"Choose a coordinator",es:"Elijan quién coordina los turnos",ht:"Chwazi moun k ap òganize yo",fr:"Choisissez qui s’en charge"}[lang]},
    {label:{en:"Your role",es:"Tu papel",ht:"Wòl ou",fr:"Votre rôle"}[lang],value:{en:"Help share her wishes",es:"Ayuda a comunicar sus deseos",ht:"Ede l fè lòt moun konnen sa l vle",fr:"Aidez-la à faire connaître ses souhaits"}[lang]},
    {icon:"🗣️",value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES",color:C.blue},
  ];
  const genDiv=(_icon,title,text)=><Reading title={title} text={text}/>;
  const renderSection=()=>{
    switch(section){
      case 0: return genDiv(g[0].icon,null,g[0].text);
      case 1: return genDiv(g[1].icon,g[1].title,g[1].text);
      case 2: return <SecVisitors lang={lang} C={C}/>;
      case 3: return <SecAdvice lang={lang} C={C}/>;
      case 4: return genDiv(g[4].icon,g[4].title,g[4].text);
      case 5: return <SecVillage lang={lang} C={C}/>;
      case 6: return genDiv(g[6].icon,g[6].title,g[6].text);
      case 7: return genDiv(g[7].icon,g[7].title,g[7].text);
      default: return null;
    }
  };
  const chapter=<GuideReader key={section} guideId="partner-village-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={"Support Village Guide"} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
