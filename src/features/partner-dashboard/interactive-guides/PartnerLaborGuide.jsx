import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

function DiscBox({text}){return <Reflection text={text}/>;}

const CONTENT = {
  techniques:{
    en:[
      {name:"Double Hip Squeeze",icon:"\u{1F932}",color:"teal",how:"If she wants this, stand behind her as she leans forward. Cup both hands on the back of her hip bones and press inward and slightly upward. Ask: “More pressure or less? Higher or lower?”",when:"Back pain during labor, including when the baby faces forward.",tip:"Let her guide the pressure. If your arms get tired, take turns with the doula."},
      {name:"Sacral Counterpressure",icon:"\u270A",color:"purple",how:"If she wants pressure on her lower back, use your fist or the heel of your hand on the flat bone at the base of her spine. Let her guide the pressure.",when:"When she wants help with back pain during a contraction.",tip:"Ask if the spot and pressure feel right. Stop if she asks or pulls away."},
      {name:"Breathing Together",icon:"\u{1F32C}",color:"blue",how:"If she wants to breathe together, take a slow breath where she can hear it.",when:"When she would like help finding a comfortable rhythm.",tip:"Speak softly and let her choose the pace."},
      {name:"Position Change",icon:"\u{1F504}",color:"green",how:"Ask whether she would like to try another position and how she would like your help.",when:"When she wants to move and her care team says it’s safe.",tip:"Ask about options, such as getting on hands and knees, if that interests her."},
      {name:"Cool Cloth / Warm Compress",icon:"\u{1F321}",color:"gold",how:"Cool damp cloth on forehead and neck between contractions. Warm compress on lower back.",when:"Between contractions. During transition especially.",tip:"Always ask before applying. Temperature preferences change rapidly in labor."},
    ],
    es:[
      {name:"Compresión de caderas",icon:"\u{1F932}",color:"teal",how:"Si ella quiere, colócate detrás mientras se inclina hacia delante. Apoya las manos en la parte posterior de los huesos de la cadera y presiona hacia dentro y un poco hacia arriba. Pregunta: «¿Más presión o menos? ¿Más arriba o más abajo?»",when:"Dolor de espalda durante el parto, incluso si el bebé está en posición posterior.",tip:"Deja que ella te indique cuánta presión aplicar. Si se te cansan los brazos, túrnate con la doula."},
      {name:"Contrapresión en el sacro",icon:"\u270A",color:"purple",how:"Si quiere presión en la parte baja de la espalda, coloca el puño o la base de la palma sobre el hueso plano al final de la columna. Deja que te indique cuánta presión aplicar.",when:"Cuando quiera ayuda con el dolor de espalda durante una contracción.",tip:"Pregunta si le viene bien la presión en ese punto. Para si te lo pide o se aparta."},
      {name:"Respirar Juntos",icon:"\u{1F32C}",color:"blue",how:"Si quiere que respiren juntos, inspira despacio para que pueda oírte.",when:"Cuando quiera ayuda para encontrar un ritmo cómodo.",tip:"Habla en voz baja y deja que ella marque el ritmo."},
      {name:"Cambio de posición",icon:"\u{1F504}",color:"green",how:"Pregúntale si quiere probar otra posición y cómo le gustaría que la ayudaras.",when:"Cuando quiera moverse y el equipo de salud confirme que es seguro.",tip:"Si le interesa, pregúntenle al equipo por otras posiciones, como apoyarse en las manos y las rodillas."},
      {name:"Pano Frio / Compresa Caliente",icon:"\u{1F321}",color:"gold",how:"Pano frio en la frente entre contracciones. Compresa caliente en la espalda baja.",when:"Entre contracciones.",tip:"Siempre pregunta antes de aplicar."},
    ],
    ht:[
      {name:"Presyon sou toude ranch",icon:"\u{1F932}",color:"teal",how:"Si li vle sa, kanpe dèyè l pandan l ap panche devan. Mete men w sou do zo ranch li yo epi peze ranch li yo youn nan direksyon lòt la epi yon ti jan anlè. Mande l: “Pou m peze pi fò oswa pi dousman? Pi wo oswa pi ba?”",when:"Lè do l fè l mal pandan tranche, tankou lè figi tibebe a vire devan.",tip:"Kite l di w ki fòs pou w peze. Si bra w fatige, ou ka fè sa youn apre lòt ak doula a."},
      {name:"Presyon anba do",icon:"\u270A",color:"purple",how:"Si li vle presyon anba do l, mete pwen w oswa baz pla men w sou zo plat ki nan bout kolòn vètebral li. Kite l di w ki fòs pou w peze.",when:"Lè li vle èd pou doulè nan do pandan yon kontraksyon.",tip:"Mande l si se la li vle w peze e si fòs la bon pou li. Sispann si l mande w sa oswa si l rale kò l."},
      {name:"Respire Ansanm",icon:"\u{1F32C}",color:"blue",how:"Si li vle nou respire ansanm, pran yon souf dousman pou l ka tande w.",when:"Lè li vle èd pou jwenn yon rit ki bon pou li.",tip:"Pale dousman epi kite l chwazi rit la."},
      {name:"Chanje Pozisyon",icon:"\u{1F504}",color:"green",how:"Mande l si l ta renmen eseye yon lòt pozisyon ak ki jan li ta renmen ou ede l.",when:"Lè li vle bouje epi ekip swen an di li ka fè sa san danje.",tip:"Si sa enterese l, mande ekip la ki chwa li genyen, tankou apiye sou men ak jenou."},
      {name:"Twal Fre / Konpres Cho",icon:"\u{1F321}",color:"gold",how:"Twal fre sou fwon ant kontraksiyon. Konpres cho sou do anba.",when:"Ant kontraksiyon.",tip:"Toujou mande anvan aplike."},
    ],
    fr:[
      {name:"Compression des hanches",icon:"\u{1F932}",color:"teal",how:"Si elle le souhaite, placez-vous derrière elle pendant qu’elle se penche en avant. Posez les mains à l’arrière des os de ses hanches et appuyez vers l’intérieur et légèrement vers le haut. Demandez-lui : « Tu préfères plus ou moins de pression ? Plus haut ou plus bas ? »",when:"Pour les douleurs de dos pendant le travail, notamment si le bébé est en position postérieure.",tip:"Laissez-la guider la pression. Si vos bras fatiguent, relayez-vous avec la doula."},
      {name:"Contre-pression sur le sacrum",icon:"\u270A",color:"purple",how:"Si elle souhaite une pression dans le bas du dos, posez le poing ou la base de la paume sur l’os plat au bas de sa colonne vertébrale. Laissez-la guider la pression.",when:"Quand elle souhaite de l’aide pour une douleur au dos pendant une contraction.",tip:"Demandez-lui si l’endroit et la pression lui conviennent. Arrêtez si elle le demande ou s’écarte."},
      {name:"Respirer Ensemble",icon:"\u{1F32C}",color:"blue",how:"Si elle souhaite respirer avec vous, inspirez lentement de façon à ce qu’elle vous entende.",when:"Quand elle aimerait de l’aide pour trouver un rythme confortable.",tip:"Parlez doucement et laissez-la choisir le rythme."},
      {name:"Changement de Position",icon:"\u{1F504}",color:"green",how:"Demandez-lui si elle souhaite essayer une autre position et comment elle aimerait être aidée.",when:"Quand elle veut bouger et que l’équipe soignante confirme qu’elle peut le faire sans danger.",tip:"Si cela l’intéresse, demandez quelles positions sont possibles, par exemple à quatre pattes."},
      {name:"Linge Frais / Compresse Chaude",icon:"\u{1F321}",color:"gold",how:"Linge frais sur le front entre les contractions. Compresse chaude dans le bas du dos.",when:"Entre les contractions.",tip:"Demandez toujours avant d appliquer."},
    ],
  },
  say:{
    en:{
      say:[
        {say:"I am right here.",why:"Presence confirmed. No pressure. No expectation."},
        {say:"You are doing it.",why:"Present tense. Not you can do it. You ARE doing it. Fact."},
        {say:"One more. Just this one.",why:"Narrows the world to one contraction."},
        {say:"Breathe with me. [then demonstrate]",why:"This invites her to breathe with you if it helps."},
        {say:"Tell me what you need.",why:"Opens the floor to her without assuming."},
        {say:"[Sit quietly. Rest a hand on her back if she wants that.]",why:"Sometimes quiet company is enough."},
      ],
      avoid:[
        {avoid:"You have got this!",why:"Cheerleader energy lands wrong in active labor. It feels dismissive."},
        {avoid:"How much longer do you think?",why:"She does not know. Asking puts pressure on her to manage your anxiety."},
        {avoid:"Do you want the epidural?",why:"Unless she asks, do not offer. Offering is pressure."},
        {avoid:"Relax or just breathe",why:"Breathe WITH her instead of instructing."},
        {avoid:"You are almost there when you do not know",why:"Broken promises in labor destroy trust quickly."},
      ],
    },
    es:{
      say:[
        {say:"Estoy aqui contigo.",why:"Presencia confirmada."},
        {say:"Lo estás haciendo.",why:"Habla en presente. Así reconoces el esfuerzo que ya está haciendo."},
        {say:"Una mas. Solo esta.",why:"Estrecha el mundo a una contraccion."},
        {say:"Respira conmigo. [luego demuestra]",why:"Es una invitación a respirar contigo si le ayuda."},
        {say:"Dime que necesitas.",why:"Abre el espacio sin asumir."},
        {say:"[Quédate en silencio. Si ella quiere, apoya una mano en su espalda.]",why:"A veces basta con acompañarla en silencio."},
      ],
      avoid:[
        {avoid:"Puedes hacerlo!",why:"La energia de animadora suena mal en el parto activo."},
        {avoid:"Cuanto tiempo mas crees que falta?",why:"Ella no lo sabe. Preguntar le pone presion."},
        {avoid:"Quieres la epidural?",why:"A menos que lo pida, no ofrezcas."},
        {avoid:"Relájate o solo respira",why:"Respira con ella en vez de darle instrucciones."},
        {avoid:"Ya casi cuando no lo sabes",why:"Las promesas rotas en el parto destruyen la confianza rapidamente."},
      ],
    },
    ht:{
      say:[
        {say:"Mwen la menm.",why:"Prezans konfime."},
        {say:"Ou ap fe li.",why:"Tan prezan. Ou AP FE LI. Reyalite."},
        {say:"Youn anko. Selman sa a.",why:"Retresi mond lan nan yon kontraksiyon."},
        {say:"Respire avè m. [montre l kouman]",why:"Ou envite l respire avè w si sa ede l."},
        {say:"Di mwen kisa ou bezwen.",why:"Ouvri espas la pou li."},
        {say:"[Rete an silans. Si li vle, mete men w sou do l.]",why:"Pafwa, rete bò kote l san pale sifi."},
      ],
      avoid:[
        {avoid:"Ou ka fe li!",why:"Eneji sipote santi mal nan travay aktif."},
        {avoid:"Konbyen tan anko ou panse?",why:"Li pa konnen. Mande mete presyon sou li."},
        {avoid:"Eske ou vle epidiral la?",why:"Sof si li mande, pa ofri."},
        {avoid:"Detann oswa jis respire",why:"Respire AVEK li olye enstriksyon."},
        {avoid:"Ou presque rive lè ou pa konnen",why:"Pwomès ki kase nan travay detwi konfyans vit."},
      ],
    },
    fr:{
      say:[
        {say:"Je suis la.",why:"Presence confirmee."},
        {say:"Tu le fais.",why:"Present. Pas tu peux le faire. Tu LE FAIS."},
        {say:"Encore une. Juste celle-ci.",why:"Reduit le monde a une contraction."},
        {say:"Respire avec moi. [puis montrez-lui]",why:"Vous lui proposez de respirer avec vous si cela l’aide."},
        {say:"Dis-moi ce dont tu as besoin.",why:"Ouvre le plancher sans supposer."},
        {say:"[Restez en silence. Posez une main sur son dos si elle le souhaite.]",why:"Parfois, une présence silencieuse suffit."},
      ],
      avoid:[
        {avoid:"Tu peux le faire!",why:"L energie de pom-pom girl resonne mal pendant le travail actif."},
        {avoid:"Combien de temps encore selon toi?",why:"Elle ne sait pas. Demander met la pression sur elle."},
        {avoid:"Tu veux la peridurale?",why:"A moins qu elle ne le demande, ne proposez pas."},
        {avoid:"Detends-toi ou respire juste",why:"Respirez AVEC elle au lieu d instruire."},
        {avoid:"Tu y es presque quand tu ne sais pas",why:"Les promesses brisees pendant le travail detruisent rapidement la confiance."},
      ],
    },
  },
};

const laborPrompts = {
  en: {"intro":"Physical support during labor can help when she wants it. You do not need to be a massage therapist. You need to be present, willing, and responsive to her cues.","practice":"Have you practiced any of these techniques? Which one are you most nervous about? What does she say she wants most from you physically?","say":"What is your instinct when she is in pain - words or action? What has she told you she needs from you in hard moments?"},
  es: {"intro":"El apoyo físico puede ayudar mucho durante el parto. No necesitas saber dar masajes profesionales. Quédate cerca, pregúntale qué le alivia y sigue sus indicaciones.","practice":"¿Has practicado alguna de estas técnicas? ¿Cuál te pone más nervioso? ¿Qué tipo de apoyo físico te ha dicho que más desea de ti?","say":"Cuando le duele, ¿tu primer impulso es hablar o actuar? ¿Qué te ha dicho que necesita de ti en los momentos difíciles?"},
  fr: {"intro":"Votre présence physique peut beaucoup aider pendant le travail. Pas besoin de savoir masser comme un professionnel : restez disponible, demandez-lui ce qui la soulage et suivez ses indications.","practice":"Avez-vous essayé certaines de ces techniques ? Laquelle vous inquiète le plus ? Quel soutien physique vous dit-elle attendre de vous avant tout ?","say":"Quand elle a mal, votre premier réflexe est-il de parler ou d’agir ? Que vous a-t-elle dit attendre de vous dans les moments difficiles ?"},
  ht: {"intro":"Sipò fizik ou ka ede l anpil pandan tranche. Ou pa bezwen yon espesyalis nan masaj. Rete bò kote l, mande l sa ki soulaje l epi suiv sa li montre w.","practice":"Èske ou deja pratike youn nan teknik sa yo? Kiyès ki fè w pi enkyè? Ki kalite sipò fizik li di li pi anvi ou ba li?","say":"Lè li gen doulè, èske premye reflèks ou se pale oswa aji? Ki sa li di w li bezwen nan men w nan moman difisil yo?"},
};

function TechniqueSection({lang,C}){
  const [open,setOpen]=useState(null);
  const data=CONTENT.techniques[lang]||CONTENT.techniques.en;
  const cm={teal:C.teal,purple:C.purple,blue:C.blue,green:C.green,gold:C.gold};
  return <div>
    <div style={{background:C.teal+"0d",border:"1px solid "+C.teal+"25",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{laborPrompts[lang].intro}</p>
    </div>
    {data.map((t,i)=>{
      const clr=cm[t.color]||C.teal; const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{t.name}</Disclosure>
        {isOpen&&<div style={{marginTop:14,paddingTop:14,borderTop:"1px solid "+clr+"20",display:"flex",gap:12,flexWrap:"wrap"}}>
          <div style={{flex:"1 1 200px"}}>
            <div style={{fontSize:13,color:clr,fontFamily:"inherit",marginBottom:6}}><GuideText>HOW</GuideText></div>
            <p style={{fontSize:16,color:C.muted,lineHeight:1.65,marginBottom:10}}>{t.how}</p>
            <div style={{fontSize:13,color:clr,fontFamily:"inherit",marginBottom:6}}><GuideText>WHEN</GuideText></div>
            <p style={{fontSize:16,color:C.muted,lineHeight:1.6,margin:0}}>{t.when}</p>
          </div>
          <div style={{flex:"0 1 220px",background:clr+"0c",border:"1px solid "+clr+"22",borderRadius:12,padding:14}}>
            <div style={{fontSize:13,color:clr,fontFamily:"inherit",marginBottom:6}}><GuideText>PARTNER TIP</GuideText></div>
            <p style={{fontSize:16,color:C.muted,lineHeight:1.6,margin:0}}>{t.tip}</p>
          </div>
        </div>}
      </div>;
    })}
    <DiscBox text={laborPrompts[lang].practice} C={C}/>
  </div>;
}

function SaySection({lang,C}){
  const d=CONTENT.say[lang]||CONTENT.say.en;
  const [tab,setTab]=useState("say");
  return <div>
    <div style={{display:"flex",gap:8,marginBottom:18}}>
      {[{v:"say",l:"Say This",c:C.green},{v:"avoid",l:"Avoid This",c:C.red}].map(o=>(
        <button type="button" aria-pressed={tab===o.v} key={o.v} onClick={()=>setTab(o.v)} style={{background:tab===o.v?o.c+"20":C.inputBg,border:"1px solid "+(tab===o.v?o.c:C.border),borderRadius:20,padding:"6px 18px",fontSize:16,fontFamily:"inherit",color:tab===o.v?o.c:C.muted,cursor:"pointer"}}><GuideText>{o.l}</GuideText></button>
      ))}
    </div>
    {tab==="say"&&d.say.map((item,i)=>(
      <div key={i} style={{background:C.green+"08",border:"1px solid "+C.green+"20",borderRadius:12,padding:14,marginBottom:10}}>
        <p style={{fontSize:16,color:C.green,fontFamily:"inherit",margin:"0 0 6px"}}>{item.say}</p>
        <p style={{fontSize:16,color:C.muted,lineHeight:1.6,margin:0}}>{item.why}</p>
      </div>
    ))}
    {tab==="avoid"&&d.avoid.map((item,i)=>(
      <div key={i} style={{background:C.red+"08",border:"1px solid "+C.red+"20",borderRadius:12,padding:14,marginBottom:10}}>
        <p style={{fontSize:16,color:C.red,fontFamily:"inherit",margin:"0 0 6px"}}>{item.avoid}</p>
        <p style={{fontSize:16,color:C.muted,lineHeight:1.6,margin:0}}>{item.why}</p>
      </div>
    ))}
    <DiscBox text={laborPrompts[lang].say} C={C}/>
  </div>;
}

function GenericSection({title,text}){return <Reading title={title} text={text}/>;}

const SECTION_DATA={
  en:{
    0:{title:"Your Role Defined",icon:"\u2693",text:"Your job in the labor room is not to fix, manage, or direct. It is to be a steady, informed, present witness. Prepared means you know the birth plan. Present means your phone is away. Calm means your steadiness is her steadiness. Humble means this is her birth, not your performance."},
    1:{title:"Reading the Room",icon:"\u{1F441}",text:"During labor, listen to her words and notice her breathing, sounds and movements. If she holds her breath or grips your hand more tightly, ask what would help. Ask before touching her. If she pulls away or says to stop, stop touching her right away. Follow her lead."},
    3:{title:"Emotional Support",icon:"\u{1F49B}",text:"Ask whether she wants quiet company, encouragement or more space. Listen without trying to manage, minimize or rush what she is feeling. Follow her lead if what she needs changes."},
    6:{title:"When Plans Change",icon:"\u{1F504}",text:"When plans change, ask her what support she wants. If she asks you to speak, ask the care team to explain her options to her. Only if the team says there is time, ask what waiting would mean. Never delay urgent care for this conversation. Support her decision. A change of plan is not a failure."},
    7:{title:"After Birth",icon:"\u{1F305}",text:"Give her the first moments. Facilitate skin-to-skin. Do not immediately announce to the world - ask when she is ready. Take photos she can use later. Tell her she was extraordinary. Then take care of yourself too - you have been through something significant. Both of you have."},
  },
  es:{
    0:{title:"Tu Rol Definido",icon:"\u2693",text:"Tu trabajo en la sala de parto no es arreglar, gestionar o dirigir. Es ser un testigo estable, informado y presente. Preparado significa que conoces el plan de parto. Presente significa que tu telefono esta guardado. Tranquilo significa que tu estabilidad es la suya."},
    1:{title:"Leer el Ambiente",icon:"\u{1F441}",text:"Durante el parto, escucha lo que dice y observa su respiración, sus sonidos y sus movimientos. Si contiene la respiración o te aprieta más la mano, pregúntale qué le ayudaría. Pregunta antes de tocarla. Si se aparta o te pide que pares, deja de tocarla de inmediato. Sigue sus indicaciones."},
    3:{title:"Apoyo Emocional",icon:"\u{1F49B}",text:"Pregúntale si prefiere compañía en silencio, palabras de ánimo o más espacio. Escúchala sin intentar controlar ni minimizar lo que siente y sin apurarla. Sigue sus indicaciones si sus necesidades cambian."},
    6:{title:"Cuando los Planes Cambian",icon:"\u{1F504}",text:"Si los planes cambian, pregúntale qué apoyo quiere. Si te pide que hables por ella, pídele al equipo de salud que le explique sus opciones. Solo si el equipo dice que hay tiempo, pregunta qué implicaría esperar. Nunca retrases la atención urgente para conversar. Apoya su decisión. Cambiar de plan no es un fracaso."},
    7:{title:"Despues del Nacimiento",icon:"\u{1F305}",text:"Dale los primeros momentos. Facilita el piel con piel. No anuncies al mundo de inmediato. Toma fotos que pueda usar. Dile que fue extraordinaria. Luego cuidade tambien a ti mismo."},
  },
  ht:{
    0:{title:"Wol Ou Defini",icon:"\u2693",text:"Travay ou nan chanm akouchman se pa pou regle, jere, oswa dirije. Se pou yon temwen estab, enfome, prezan. Prepare vle di ou konnen plan akouchman an. Prezan vle di telefon ou lwen. Trankil vle di stabilite ou se stabilite pa li."},
    1:{title:"Suiv siy li ba w yo",icon:"\u{1F441}",text:"Pandan tranche, koute pawòl li epi suiv jan l respire, son li fè ak mouvman l yo. Si li kenbe souf li oswa li sere men w pi fò, mande l sa ki ta ede l. Mande l pèmisyon anvan w manyen l. Si li rale kò l oswa li mande w sispann, sispann manyen l tousuit. Suiv sa l di w ak sa l montre w."},
    3:{title:"Sipò emosyonèl",icon:"\u{1F49B}",text:"Mande l si li vle w rete bò kote l an silans, ba l ankourajman oswa kite l yon ti espas. Koute l san w pa eseye kontwole sa l santi, minimize l oswa prese l. Suiv sa l mande si bezwen l chanje."},
    6:{title:"Lè plan yo chanje",icon:"\u{1F504}",text:"Si plan yo chanje, mande l ki sipò li vle. Si li mande w pale pou li, mande ekip swen an esplike l ki chwa li genyen. Mande sa k ta rive si nou ta tann sèlman si ekip la di gen tan pou sa. Pa janm retade swen ijan pou n pale. Soutni desizyon l. Chanje plan pa vle di nou echwe."},
    7:{title:"Apre Akouchman",icon:"\u{1F305}",text:"Kite l pwofite premye moman yo ak tibebe a. Ede l fè kontak po a po si li vle. Mande l ki lè li pare pou pataje nouvèl la epi si li vle foto. Di l jan li te ekstraòdinè. Epi pran swen tèt ou tou. Nou toude sot viv yon gwo moman."},
  },
  fr:{
    0:{title:"Votre Role Defini",icon:"\u2693",text:"Votre travail dans la salle d accouchement n est pas de resoudre, gerer ou diriger. C est d etre un temoin stable, informe et present. Prepare signifie que vous connaissez le plan. Present signifie que votre telephone est range. Calme signifie que votre stabilite est la sienne."},
    1:{title:"Être à l’écoute",icon:"\u{1F441}",text:"Pendant le travail, écoutez ses paroles et prêtez attention à sa respiration, aux sons qu’elle émet et à ses mouvements. Si elle retient son souffle ou vous serre la main plus fort, demandez-lui ce qui l’aiderait. Demandez son accord avant de la toucher. Si elle s’écarte ou vous demande d’arrêter, cessez immédiatement de la toucher. Suivez ses indications."},
    3:{title:"Soutien émotionnel",icon:"\u{1F49B}",text:"Demandez-lui si elle préfère une présence silencieuse, des encouragements ou plus d’espace. Écoutez-la sans chercher à contrôler ou à minimiser ce qu’elle ressent et sans la presser. Suivez ses indications si ses besoins changent."},
    6:{title:"Quand les Plans Changent",icon:"\u{1F504}",text:"Si le projet de naissance change, demandez-lui quel soutien elle souhaite. Si elle vous demande de parler en son nom, demandez à l’équipe soignante de lui expliquer ses options. Ne demandez ce qu’impliquerait une attente que si l’équipe confirme que vous avez le temps. Ne retardez jamais les soins urgents pour en discuter. Soutenez sa décision. Changer de projet n’est pas un échec."},
    7:{title:"Apres la Naissance",icon:"\u{1F305}",text:"Donnez-lui les premiers moments. Facilitez le peau-a-peau. N annoncez pas immediatement au monde. Dites-lui qu elle etait extraordinaire. Puis prenez soin de vous aussi."},
  },
};

// Adapted from the Communication guide's birth-preference discussion. Prompts are examples.
const advocacy = {
  "en": {
    "label": "Sample conversation prompts",
    "intro": "Give her time to speak. Ask what she wants from you, and speak for her only if she asks. These are examples, not steps to finish before urgent care.",
    "prompts": [
      [
        "Ask her first",
        "What matters most to you right now? How would you like me to help?"
      ],
      [
        "If she asks you to ask the care team",
        "Could you explain the options to her? Is a decision needed now, or is there time for her questions?"
      ],
      [
        "If she changes her mind",
        "I hear you. I’ll support what you want now. Would you like to tell the team, or would you like me to share what you just said?"
      ]
    ]
  },
  "es": {
    "label": "Ejemplos de frases para conversar",
    "intro": "Dale tiempo para hablar. Pregúntale qué necesita de ti y habla en su nombre solo si ella te lo pide. Son ejemplos, no pasos que deban completarse antes de recibir atención urgente.",
    "prompts": [
      [
        "Pregúntale a ella primero",
        "¿Qué es lo más importante para ti ahora? ¿Cómo te gustaría que te ayudara?"
      ],
      [
        "Si te pide que le preguntes al equipo de salud",
        "¿Podrían explicarle las opciones? ¿Hace falta que decida ahora o hay tiempo para que haga preguntas?"
      ],
      [
        "Si cambia de opinión",
        "Te escucho. Voy a apoyar lo que quieres ahora. ¿Quieres decírselo tú al equipo o prefieres que les cuente lo que acabas de decir?"
      ]
    ]
  },
  "fr": {
    "label": "Exemples de phrases pour en parler",
    "intro": "Laissez-lui le temps de parler. Demandez-lui ce qu’elle attend de vous et ne parlez en son nom que si elle vous le demande. Ce sont des exemples, pas des étapes à suivre avant des soins urgents.",
    "prompts": [
      [
        "Demandez-lui d’abord",
        "Qu’est-ce qui compte le plus pour toi en ce moment ? Comment aimerais-tu que je t’aide ?"
      ],
      [
        "Si elle vous demande d’interroger l’équipe soignante",
        "Pourriez-vous lui expliquer les options ? Doit-elle se décider maintenant ou a-t-elle le temps de poser ses questions ?"
      ],
      [
        "Si elle change d’avis",
        "Je t’écoute. Je soutiens ton choix. Veux-tu le dire toi-même à l’équipe ou préfères-tu que je lui répète ce que tu viens de dire ?"
      ]
    ]
  },
  "ht": {
    "label": "Egzanp fraz pou kòmanse pale",
    "intro": "Ba l tan pou l pale. Mande l ki sa li bezwen nan men w. Pale nan non li sèlman si li mande w sa. Fraz sa yo se egzanp; yo pa etap pou suiv anvan li resevwa swen ijan.",
    "prompts": [
      [
        "Mande l anvan",
        "Ki sa ki pi enpòtan pou ou kounye a? Ki jan ou ta renmen m ede w?"
      ],
      [
        "Si li mande w poze ekip swen an kesyon",
        "Èske nou ka esplike l ki chwa li genyen? Èske li bezwen deside kounye a, oswa èske li gen tan pou l poze kesyon?"
      ],
      [
        "Si li chanje lide",
        "Mwen tande w. M ap soutni chwa w fè kounye a. Èske ou vle di ekip la sa ou menm, oswa èske ou ta renmen m di yo sa ou sot di a?"
      ]
    ]
  }
};

function AdvocacySection({copy}){
  return <section className="space-y-4">
    <p className="max-w-prose">{copy.intro}</p>
    <h4 className="font-bold">{copy.label}</h4>
    <ol className="space-y-3">
      {copy.prompts.map(([when,phrase],i)=><li key={when} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="text-sm font-bold text-cyan-800 dark:text-cyan-200"><span aria-hidden="true">{i+1}. </span>{when}</p>
        <blockquote className="mt-1 max-w-prose">{phrase}</blockquote>
      </li>)}
    </ol>
  </section>;
}

const NAV={
  en:["Your Role Defined","Reading the Room","Physical Support","Emotional Support","What to Say","Being Her Advocate","When Plans Change","After Birth"],
  es:["Tu Rol Definido","Leyendo el Ambiente","Apoyo Fisico","Apoyo Emocional","Que Decir","Ser Su Defensor","Cuando los Planes Cambian","Despues del Parto"],
  ht:["Wol Ou Defini","Li Anviwonman an","Sipyo Fizik","Sipyo Emosyonel","Kisa Pou Di","Defann Li","Le Plan Yo Chanje","Apre Akouchman"],
  fr:["Votre Role Defini","Lire l Ambiance","Soutien Physique","Soutien Emotionnel","Quoi Dire","Etre Son Defenseur","Quand les Plans Changent","Apres la Naissance"],
};


export default function PartnerLaborGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }){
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
    {icon:"\u{1F932}",value:"5",label:lang==="en"?"PHYSICAL TECHNIQUES":lang==="es"?"TÉCNICAS FÍSICAS":lang==="ht"?"TEKNIK FIZIK":"TECHNIQUES PHYSIQUES",color:C.teal},
    {icon:"\u{1F4AC}",value:"6",label:lang==="en"?"PHRASES THAT HELP":lang==="es"?"FRASES QUE AYUDAN":lang==="ht"?"FRAZ KI EDE":"PHRASES QUI AIDENT",color:C.green},
    {value:advocacy[lang].prompts.length,label:advocacy[lang].label,color:C.purple},
    {icon:"\u{1F5E3}",value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES",color:C.accent},
  ];
  const sd=SECTION_DATA[lang]||SECTION_DATA.en;
  const renderSection=()=>{
    if(section===2) return <TechniqueSection lang={lang} C={C}/>;
    if(section===4) return <SaySection lang={lang} C={C}/>;
    if(section===5) return <AdvocacySection copy={advocacy[lang]}/>;
    const d=sd[section];
    return <GenericSection title={d.title} icon={d.icon} text={d.text} C={C}/>;
  };
  const chapter=<GuideReader key={section} guideId="partner-labor-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={"Labor Readiness Guide"} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
