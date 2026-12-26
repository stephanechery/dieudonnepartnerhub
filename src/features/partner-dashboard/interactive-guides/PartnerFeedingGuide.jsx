import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["Why Feeding Matters to You","How Breastfeeding Works","What Makes It Hard","Your Role at Every Feeding","Latch, Supply & Pumping","When Formula is the Right Choice","Supporting Her Decision","Bottle Feeding Together"],
  es:["Por Qué La Alimentación Te Importa","Cómo Funciona la Lactancia","Qué La Hace Difícil","Tu Rol en Cada Toma","Agarre, Producción y Extracción","Cuando la Fórmula es la Elección Correcta","Apoyar Su Decisión","Alimentar con Biberón Juntos"],
  ht:["Poukisa Manje Enpòtan Pou Ou","Kòman Alètman Travay","Sa Ki Rann Li Difisil","Wòl Ou nan Chak Manje","Pran, Pwodiksyon ak Ponp","Lè Fòmil Se Bon Chwa","Sipòte Desizyon Li","Bay Bibwon Ansanm"],
  fr:["Pourquoi l'Alimentation Vous Importe","Comment Fonctionne l'Allaitement","Ce qui le Rend Difficile","Votre Rôle à Chaque Tétée","Mise au sein, Production et Tire-lait","Quand choisir le lait infantile","Soutenir Sa Décision","Donner le Biberon Ensemble"],
};


const HOW_WORKS={
  en:{title:"How Breastfeeding Actually Works",
    intro:"Breastfeeding can take practice. Every parent and baby learns at their own pace. Ask her what support she wants.",
    supply:"Frequent breastfeeding or expressing milk signals the body to keep making milk. In the first weeks, babies often feed at night as well as during the day.",
    stages:[
      {name:"Colostrum",color:"gold",desc:"This first milk comes in small amounts and is rich in nutrients and antibodies."},
      {name:"Transitional milk",color:"teal",desc:"As more milk comes in during the first days, the breasts may feel full, firm or uncomfortable. The timing varies."},
      {name:"Mature milk",color:"blue",desc:"Breasts may feel softer as milk production settles. Softness alone does not tell you how much milk the baby is getting."},
    ],
    your_role:"If she wants to breastfeed, ask what would make feeding easier for her. Offer to handle other tasks so she has time to rest.",
    discussion:"Have you learned about breastfeeding specifically  -  not just that it is recommended, but how it actually works? What questions do you have?",
  },
  es:{title:"Cómo Funciona Realmente la Lactancia",
    intro:"Amamantar puede requerir práctica. Cada madre y cada bebé aprenden a su ritmo. Pregúntale qué apoyo quiere.",
    supply:"Amamantar o extraerse leche con frecuencia le indica al cuerpo que siga produciendo leche. En las primeras semanas, los bebés suelen alimentarse tanto de día como de noche.",
    stages:[
      {name:"Calostro",color:"gold",desc:"Esta primera leche se produce en pequeñas cantidades y es rica en nutrientes y anticuerpos."},
      {name:"Leche de transición",color:"teal",desc:"Cuando aumenta la cantidad de leche en los primeros días, los pechos pueden sentirse llenos, duros o incómodos. El momento varía."},
      {name:"Leche madura",color:"blue",desc:"Cuando la producción se estabiliza, los pechos pueden sentirse más blandos. Eso por sí solo no indica cuánta leche toma el bebé."},
    ],
    your_role:"Si quiere amamantar, pregúntale qué le facilitaría las tomas. Ofrécete a hacer otras tareas para que pueda descansar.",
    discussion:"¿Has aprendido sobre la lactancia específicamente  -  no solo que se recomienda, sino cómo funciona realmente? ¿Qué preguntas tienes?",
  },
  ht:{title:"Kòman Alètman Reyèlman Travay",
    intro:"Aprann bay tete ka mande pratik. Chak manman ak chak tibebe aprann nan rit pa yo. Mande l ki sipò li vle.",
    supply:"Lè li bay tete oswa li tire lèt souvan, sa bay kò l siyal pou l kontinye pwodui lèt. Nan premye semèn yo, tibebe konn manje lajounen kou lannuit.",
    stages:[
      {name:"Kolostwòm",color:"gold",desc:"Premye lèt sa a soti an ti kantite. Li gen anpil eleman nitritif ak antikò."},
      {name:"Lèt tranzisyon",color:"teal",desc:"Lè kantite lèt la ogmante nan premye jou yo, tete yo ka vin plen, di oswa fè l malalèz. Sa pa rive menm lè pou tout moun."},
      {name:"Lèt ki gen matirite",color:"blue",desc:"Lè pwodiksyon lèt la vin regilye, tete yo ka vin pi mou. Sa sèlman pa di w ki kantite lèt tibebe a bwè."},
    ],
    your_role:"Si li vle bay tete, mande l sa ki ta rann sa pi fasil pou li. Ofri pou w fè lòt travay pou l ka jwenn tan repoze.",
    discussion:"Eske ou aprann sou alètman espesyalman  -  pa sèlman ke yo rekòmande li, men kòman li reyèlman travay? Ki kesyon ou genyen?",
  },
  fr:{title:"Comment Fonctionne Vraiment l'Allaitement",
    intro:"L’allaitement peut demander de la pratique. Chaque mère et chaque bébé apprennent à leur rythme. Demandez-lui quel soutien elle souhaite.",
    supply:"Les tétées ou les séances de tire-lait fréquentes signalent au corps de continuer à produire du lait. Les premières semaines, les bébés tètent souvent la nuit comme le jour.",
    stages:[
      {name:"Colostrum",color:"gold",desc:"Ce premier lait est produit en petites quantités. Il est riche en nutriments et en anticorps."},
      {name:"Lait de transition",color:"teal",desc:"Quand la quantité de lait augmente dans les premiers jours, les seins peuvent devenir tendus, durs ou inconfortables. Le moment varie d’une personne à l’autre."},
      {name:"Lait mature",color:"blue",desc:"Quand la production se stabilise, les seins peuvent s’assouplir. Cela ne permet pas à lui seul de savoir quelle quantité de lait le bébé reçoit."},
    ],
    your_role:"Si elle souhaite allaiter, demandez-lui ce qui faciliterait les tétées. Proposez de vous charger d’autres tâches pour lui laisser du temps pour se reposer.",
    discussion:"Avez-vous appris sur l'allaitement spécifiquement  -  pas seulement qu'il est recommandé, mais comment il fonctionne réellement? Quelles questions avez-vous?",
  },
};

const HARD={
  en:{title:"What Makes Breastfeeding Hard",
    intro:"Breastfeeding can be difficult. Take her concerns seriously and ask what would help her meet her feeding goals.",
    challenges:[
      {challenge:"Latch pain and nipple damage",color:"red",partner:"Take pain seriously. Offer to help her contact her care team or a lactation consultant promptly."},
      {challenge:"Engorgement",color:"orange",partner:"Full, firm breasts can be uncomfortable. Offer help with frequent feeds if she wants it. Her care team or a lactation consultant can advise."},
      {challenge:"Supply anxiety",color:"purple",partner:"Wet diapers and weight changes can help the baby’s care team assess intake. What to expect depends on the baby’s age."},
      {challenge:"Exhaustion from frequent feeding",color:"blue",partner:"Offer to bring the baby, help her get comfortable and settle the baby after feeds. Share nighttime tasks so she can rest."},
      {challenge:"Bottle preference",color:"teal",partner:"If the baby also takes a bottle, ask a lactation consultant how to follow the baby’s pace."},
    ],
    critical_rule:"Support her feeding choice without pressure. If you’re worried the baby isn’t getting enough to eat, contact the baby’s care team right away.",
    discussion:"What breastfeeding challenges have come up or do you anticipate? How do you plan to respond without accidentally undermining her?",
  },
  es:{title:"Qué Hace Difícil la Lactancia",
    intro:"Amamantar puede ser difícil. Toma en serio sus inquietudes y pregúntale qué le ayudaría a lograr sus objetivos de alimentación.",
    challenges:[
      {challenge:"Dolor al agarre y daño en los pezones",color:"red",partner:"Toma en serio el dolor. Ofrécete a ayudarla a contactar cuanto antes con su equipo de salud o una especialista en lactancia."},
      {challenge:"Congestión mamaria",color:"orange",partner:"Los pechos llenos y duros pueden causar molestias. Si quiere, ayúdala a amamantar con frecuencia. Su equipo de salud o una especialista en lactancia pueden orientarla."},
      {challenge:"Ansiedad sobre la producción",color:"purple",partner:"Los pañales mojados y los cambios de peso pueden ayudar al equipo de salud a evaluar si el bebé toma suficiente leche. Lo que se espera depende de su edad."},
      {challenge:"Agotamiento por las tomas frecuentes",color:"blue",partner:"Ofrécete a traerle al bebé, ayudarla a ponerse cómoda y calmar al bebé después de las tomas. Comparte las tareas nocturnas para que pueda descansar."},
      {challenge:"Preferencia por el biberón",color:"teal",partner:"Si el bebé también toma biberón, pregunta a una especialista en lactancia cómo seguir el ritmo del bebé."},
    ],
    critical_rule:"Apoya su decisión sin presionarla. Si te preocupa que el bebé no esté comiendo lo suficiente, contacta de inmediato con su equipo de salud.",
    discussion:"¿Qué desafíos de lactancia han surgido o anticipas? ¿Cómo planeas responder sin socavarla accidentalmente?",
  },
  ht:{title:"Sa Ki Rann Alètman Difisil",
    intro:"Bay tete ka difisil. Pran enkyetid li oserye epi mande l sa ki ta ede l nouri tibebe a jan li vle a.",
    challenges:[
      {challenge:"Doulè lè tibebe a pran tete oswa pwent tete ki blese",color:"red",partner:"Pran doulè a oserye. Ofri pou w ede l kontakte ekip swen li oswa yon espesyalis nan bay tete san pèdi tan."},
      {challenge:"Tete ki twò plen",color:"orange",partner:"Lè tete yo plen epi yo di, sa ka fè l malalèz. Si li vle, ede l bay tete souvan. Ekip swen li oswa yon espesyalis nan bay tete ka ba l konsèy."},
      {challenge:"Enkyetid sou pwodiksyon",color:"purple",partner:"Kouchèt ki mouye ak chanjman nan pwa tibebe a ka ede ekip swen li wè si li bwè ase lèt. Sa yo atann nan depann de laj tibebe a."},
      {challenge:"Fatig paske tibebe a manje souvan",color:"blue",partner:"Ofri pou w pote tibebe a ba li, ede l alèz epi kalme tibebe a lè l fin manje. Pataje travay lannuit yo pou l ka repoze."},
      {challenge:"Lè tibebe a pito bibwon",color:"teal",partner:"Si tibebe a bwè nan bibwon tou, mande yon espesyalis nan bay tete ki jan pou w suiv rit tibebe a."},
    ],
    critical_rule:"Soutni chwa li san w pa fè presyon sou li. Si w enkyè paske tibebe a ka pa manje ase, kontakte ekip swen tibebe a tousuit.",
    discussion:"Ki defi alètman ki parèt oswa ou antisipe? Kòman ou planifye reponn san aksidantèlman minye li?",
  },
  fr:{title:"Ce qui Rend l'Allaitement Difficile",
    intro:"L’allaitement peut être difficile. Prenez ses préoccupations au sérieux et demandez-lui ce qui l’aiderait à nourrir le bébé comme elle le souhaite.",
    challenges:[
      {challenge:"Douleur à la mise au sein et dommages aux mamelons",color:"red",partner:"Prenez sa douleur au sérieux. Proposez de l’aider à joindre rapidement son équipe soignante ou une consultante en lactation."},
      {challenge:"Engorgement mammaire",color:"orange",partner:"Des seins tendus et durs peuvent être inconfortables. Si elle le souhaite, aidez-la à proposer le sein souvent. Son équipe soignante ou une consultante en lactation peuvent la conseiller."},
      {challenge:"Anxiété sur la production",color:"purple",partner:"Les couches mouillées et les variations de poids peuvent aider l’équipe soignante à évaluer si le bébé boit assez. Les repères varient selon son âge."},
      {challenge:"Fatigue liée aux tétées fréquentes",color:"blue",partner:"Proposez de lui amener le bébé, de l’aider à s’installer et d’apaiser le bébé après la tétée. Partagez les tâches la nuit pour qu’elle puisse se reposer."},
      {challenge:"Préférence pour le biberon",color:"teal",partner:"Si le bébé prend aussi le biberon, demandez à une consultante en lactation comment respecter son rythme."},
    ],
    critical_rule:"Soutenez son choix sans lui mettre de pression. Si vous craignez que le bébé ne mange pas assez, contactez immédiatement l’équipe soignante du bébé.",
    discussion:"Quels défis d'allaitement sont apparus ou anticipez-vous? Comment planifiez-vous de répondre sans saper accidentellement son allaitement?",
  },
};

const FORMULA={
  en:{title:"When Formula Is the Right Choice",
    intro:"Formula is a valid feeding choice. Families may choose or need it because of health needs, adoption, milk supply, work or personal preference. Using formula does not mean anyone has failed.",
    reasons:["Medical contraindication to breastfeeding  -  certain infections, medications, or conditions","Adoption or surrogacy  -  the birth parent may not be present","Not enough milk to meet the baby’s needs","Baby has a condition requiring specialized formula","Return to work or schedule makes breastfeeding unsustainable","Personal choice  -  this is sufficient","Partner is the primary parent and will be feeding alone"],
    respect:["Her feeding decision is hers  -  and it may be medically determined","Do not ask her to justify formula feeding to you or to others","Do not repeat things you have heard about 'breast is best' unless asked","If relatives ask, redirect: 'She is feeding the baby and that is what matters'","Support her if her feeding plans change."],
    your_role:["Learn to prepare formula correctly  -  temperature, ratio, storage","Take formula feeds so she can sleep  -  this is one of your greatest assets","Never express disappointment about formula feeding even subtly","Know the cost and have it in your budget","Build formula prep into the night routine so she is not doing it alone at 3 AM"],
    discussion:"What is your honest feeling about formula feeding? Have you said anything about it  -  directly or indirectly  -  that may have added pressure?",
  },
  es:{title:"Cuando la Fórmula es la Elección Correcta",
    intro:"La fórmula es una opción válida. Algunas familias la eligen o la necesitan por motivos de salud, adopción, producción de leche, trabajo o preferencia personal. Usar fórmula no significa que nadie haya fracasado.",
    reasons:["Contraindicación médica para la lactancia  -  ciertas infecciones, medicamentos o condiciones","Adopción o gestación subrogada","Producción de leche insuficiente para las necesidades del bebé","El bebé tiene una condición que requiere fórmula especializada","El regreso al trabajo hace que la lactancia sea insostenible","Elección personal  -  esto es suficiente","La persona que cuida al bebé necesita alimentarlo por su cuenta"],
    respect:["Su decisión de alimentación es suya","No le pidas que justifique la alimentación con fórmula","No repitas cosas sobre 'la lactancia es mejor' a menos que se te pregunte","Si la familia pregunta, puedes decir: «El bebé está comiendo y eso es lo importante».","Apóyala si cambian sus planes."],
    your_role:["Aprende a preparar la fórmula correctamente: temperatura, proporciones y conservación","Ocúpate de algunas tomas para que ella pueda dormir","Nunca expreses decepción sobre la alimentación con fórmula","Conoce el costo y tenlo en tu presupuesto","Incorpora la preparación de fórmula en la rutina nocturna"],
    discussion:"¿Cuál es tu sentimiento honesto sobre la alimentación con fórmula? ¿Has dicho algo al respecto  -  directa o indirectamente  -  que pueda haber añadido presión?",
  },
  ht:{title:"Lè Fòmil Se Bon Chwa",
    intro:"Lèt fòmil se yon chwa ki valab. Fanmi yo ka chwazi l oswa bezwen l pou rezon sante, adopsyon, kantite lèt tete yo genyen, travay oswa preferans pèsonèl. Lè yo bay lèt fòmil, sa pa vle di pèsonn echwe.",
    reasons:["Kontrendikasyon medikal pou alètman  -  sèten enfeksyon, medikaman, oswa kondisyon","Adopsyon oswa siroji","Pa gen ase lèt tete pou bezwen tibebe a","Bebe a gen yon kondisyon ki mande fòmil espesyalize","Tounen nan travay rann alètman pa dirab","Chwa pèsonèl  -  sa ase","Moun ki pran swen tibebe a bezwen ba l manje poukont li"],
    respect:["Desizyon manje li se pa li","Pa mande li jistifye bay bibwon fòmil ba ou oswa bay lòt moun","Pa repete bagay ou tande sou 'tete pi bon' sof si yo mande ou","Si fanmi an mande, ou ka di: «Tibebe a ap manje e se sa ki enpòtan.»","Soutni l si li chanje plan."],
    your_role:["Aprann prepare lèt fòmil kòrèkteman: tanperati, kantite ak fason pou konsève l","Bay tibebe a lèt fòmil lè se tou pa w pou li ka dòmi","Pa montre ou desi si li chwazi lèt fòmil","Konnen pri a epi genyen li nan bidjè ou","Entegre prepare fòmil nan woutinn lannuit"],
    discussion:"Kisa santi ou onèt sou bay bibwon fòmil? Eske ou te di yon bagay sou li  -  dirèkteman oswa endirèkteman  -  ki ka te ajoute presyon?",
  },
  fr:{title:"Quand choisir le lait infantile",
    intro:"Le lait infantile est un choix valable. Une famille peut y recourir pour des raisons de santé, d’adoption, de production de lait, de travail ou de préférence personnelle. Utiliser du lait infantile n’est pas un échec.",
    reasons:["Contre-indication médicale à l'allaitement  -  certaines infections, médicaments ou conditions","Adoption ou gestation pour autrui","Production de lait insuffisante pour les besoins du bébé","Le bébé a une condition nécessitant une préparation spécialisée","Le retour au travail rend l'allaitement insoutenable","Choix personnel  -  cela suffit","La personne qui s’occupe du bébé doit pouvoir le nourrir seule"],
    respect:["Sa décision d'alimentation est la sienne","Ne lui demandez pas de justifier le choix du lait infantile","Ne répétez pas des choses sur 'le sein c'est mieux' à moins qu'on vous le demande","Si vos proches posent des questions, vous pouvez dire : « Le bébé est nourri et c’est ce qui compte. »","Soutenez-la si elle change de projet."],
    your_role:["Apprenez à préparer le lait infantile correctement : température, proportions et conservation","Prenez en charge les biberons pour qu'elle puisse dormir","N'exprimez jamais de déception concernant le choix du lait infantile","Connaissez le coût et prévoyez-le dans votre budget","Intégrez la préparation du biberon dans la routine nocturne"],
    discussion:"Quel est votre sentiment honnête concernant le lait infantile? Avez-vous dit quelque chose à ce sujet  -  directement ou indirectement  -  qui a pu ajouter de la pression?",
  },
};

function DiscBox({text}){return <Reflection text={text}/>;}

function SecHowWorks({lang,C}){
  const d=HOW_WORKS[lang];
  const [open,setOpen]=useState(null);
  const cm={gold:C.gold,teal:C.teal,blue:C.blue};
  return <div>
    <div style={{background:C.pink+"0d",border:"1px solid "+C.pink+"25",borderRadius:12,padding:16,marginBottom:16}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    <div style={{background:C.cardAlt,border:"1px solid "+C.border,borderRadius:12,padding:16,marginBottom:16}}>
      <div style={{fontSize:13,color:C.accent,fontFamily:"inherit",marginBottom:8}}><GuideText>SUPPLY & DEMAND  -  THE KEY PRINCIPLE</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.supply}</p>
    </div>
    {d.stages.map((s,i)=>{
      const clr=cm[s.color]; const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{s.name}</Disclosure>
        {isOpen&&<p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:"12px 0 0",paddingTop:12,borderTop:"1px solid "+clr+"20"}}>{s.desc}</p>}
      </div>;
    })}
    <div style={{background:C.green+"0a",border:"1px solid "+C.green+"22",borderRadius:12,padding:14,marginBottom:14}}>
      <div style={{fontSize:13,color:C.green,fontFamily:"inherit",marginBottom:6}}><GuideText>YOUR ROLE</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.your_role}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecHard({lang,C}){
  const d=HARD[lang];
  const [open,setOpen]=useState(null);
  const cm={red:C.red,orange:C.orange,purple:C.purple,blue:C.blue,teal:C.teal};
  return <div>
    <div style={{background:C.orange+"0d",border:"1px solid "+C.orange+"25",borderRadius:12,padding:16,marginBottom:16}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    {d.challenges.map((ch,i)=>{
      const clr=cm[ch.color]; const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{ch.challenge}</Disclosure>
        {isOpen&&<div style={{marginTop:12,paddingTop:12,borderTop:"1px solid "+clr+"20"}}>
          <div style={{fontSize:13,color:clr,fontFamily:"inherit",marginBottom:6}}><GuideText>YOUR ROLE</GuideText></div>
          <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{ch.partner}</p>
        </div>}
      </div>;
    })}
    <div style={{background:C.red+"0a",border:"1px solid "+C.red+"22",borderRadius:12,padding:14,marginBottom:14}}>
      <div style={{fontSize:13,color:C.red,fontFamily:"inherit",marginBottom:6}}><GuideText>CRITICAL RULE</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.critical_rule}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecFormula({lang,C}){
  const d=FORMULA[lang];
  return <div>
    <div style={{background:C.blue+"0d",border:"1px solid "+C.blue+"25",borderRadius:12,padding:16,marginBottom:16}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12,marginBottom:14}}>
      <div style={{background:C.cardAlt,border:"1px solid "+C.border,borderRadius:14,padding:16}}>
        <div style={{fontSize:13,color:C.teal,fontFamily:"inherit",marginBottom:10}}><GuideText>REASONS FAMILIES CHOOSE FORMULA</GuideText></div>
        {d.reasons.map((r,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
          <div style={{width:4,height:4,borderRadius:"50%",background:C.teal,flexShrink:0,marginTop:5}}/>
          <span style={{fontSize:16,color:C.muted,lineHeight:1.5}}>{r}</span>
        </div>)}
      </div>
      <div style={{background:C.cardAlt,border:"1px solid "+C.border,borderRadius:14,padding:16}}>
        <div style={{fontSize:13,color:C.green,fontFamily:"inherit",marginBottom:10}}><GuideText>HOW TO RESPECT HER CHOICE</GuideText></div>
        {d.respect.map((r,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
          <div style={{width:4,height:4,borderRadius:"50%",background:C.green,flexShrink:0,marginTop:5}}/>
          <span style={{fontSize:16,color:C.muted,lineHeight:1.5}}>{r}</span>
        </div>)}
      </div>
    </div>
    <div style={{background:C.accent+"0d",border:"1px solid "+C.accent+"28",borderRadius:14,padding:16,marginBottom:14}}>
      <div style={{fontSize:13,color:C.accent,fontFamily:"inherit",marginBottom:10}}><GuideText>YOUR SPECIFIC ROLE</GuideText></div>
      {d.your_role.map((r,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
        <div style={{width:4,height:4,borderRadius:"50%",background:C.accent,flexShrink:0,marginTop:5}}/>
        <span style={{fontSize:16,color:C.muted,lineHeight:1.5}}>{r}</span>
      </div>)}
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

// Home storage for full-term babies: https://www.cdc.gov/breastfeeding/pdf/preparation-of-breast-milk_H.pdf
// Cleaning vs. extra sanitizing: https://www.cdc.gov/hygiene/about/about-breast-pump-hygiene.html
const milkHandling = {
  en: {
    clean: "After each use, take apart and wash the pump parts that touch the breast or milk. Let them air-dry completely. The CDC recommends daily sanitizing after cleaning for extra protection, especially for babies under 2 months, born prematurely or with weakened immune systems.",
    store: "CDC home storage times for freshly expressed milk for a full-term baby: up to 4 hours at 77°F (25°C) or cooler, or up to 4 days in the refrigerator at 40°F (4°C). In a freezer at 0°F (−18°C) or colder, use within 6 months for best quality; up to 12 months is acceptable. These times do not apply to thawed milk or leftovers from a feeding.",
  },
  es: {
    clean: "Después de cada uso, desmonta y lava las piezas del extractor que tocan el pecho o la leche. Deja que se sequen por completo al aire. Para mayor protección, los CDC recomiendan desinfectarlas a diario después de lavarlas, sobre todo si el bebé tiene menos de 2 meses, nació prematuro o tiene las defensas bajas.",
    store: "Según los CDC, en casa puedes conservar la leche recién extraída para un bebé nacido a término hasta 4 horas a 77°F (25°C) o menos, o hasta 4 días en el refrigerador a 40°F (4°C). En el congelador a 0°F (−18°C) o menos, es preferible usarla en los primeros 6 meses, aunque se acepta hasta 12 meses. Estos plazos no se aplican a la leche descongelada ni a la que sobra de una toma.",
  },
  fr: {
    clean: "Après chaque utilisation, démontez et lavez les pièces du tire-lait en contact avec le sein ou le lait. Laissez-les sécher complètement à l’air libre. Pour une protection supplémentaire, les CDC recommandent de les désinfecter chaque jour après le lavage, surtout si le bébé a moins de 2 mois, est né prématurément ou a des défenses immunitaires affaiblies.",
    store: "Selon les CDC, le lait fraîchement tiré pour un bébé né à terme se conserve à la maison jusqu’à 4 heures à 77°F (25°C) ou moins, ou jusqu’à 4 jours au réfrigérateur à 40°F (4°C). Au congélateur à 0°F (−18°C) ou moins, utilisez-le de préférence dans les 6 mois. Une conservation jusqu’à 12 mois est acceptable. Ces durées ne valent pas pour le lait décongelé ni pour les restes d’un biberon entamé.",
  },
  ht: {
    clean: "Apre chak itilizasyon, demonte epi lave pyès ponp lan ki touche tete a oswa lèt la. Kite yo seche nèt nan lè. Pou plis pwoteksyon, CDC rekòmande pou w dezenfekte yo chak jou apre w fin lave yo, sitou si tibebe a poko gen 2 mwa, li fèt anvan lè oswa sistèm defans kò li fèb.",
    store: "Dapre CDC, pou yon tibebe ki fèt a tèm, ou ka konsève lèt ki fèk soti nan tete a lakay ou pandan jiska 4 èdtan a 77°F (25°C) oswa pi ba, oswa jiska 4 jou nan frijidè ki kenbe tanperati 40°F (4°C). Nan frizè ki kenbe tanperati 0°F (−18°C) oswa pi ba, li pi bon pou w sèvi ak lèt la nan premye 6 mwa yo, men jiska 12 mwa akseptab. Dire sa yo pa valab pou lèt ki dekonjle oswa sa ki rete nan bibwon an apre tibebe a fin bwè.",
  },
};

const GENERIC_G9={
  en:{
    0:{icon:"🤱",text:"Ask her how she wants to feed the baby and what kind of help she’d like. Learning about breastfeeding, pumping and formula can make it easier to share the work without putting pressure on her. Her goals may change."},
    3:{icon:"👐",title:"Your Role at Every Feeding",text:"Newborns feed often, including at night. Offer to bring the baby, help her get comfortable and have water and a snack ready. You can help the baby burp, settle the baby afterward and take care of cleanup. Ask which tasks would give her the most rest."},
    4:{icon:"📊",title:"Latch, Supply and Pumping Basics",text:"With a good latch, the baby’s mouth opens wide over the areola, lips turn outward and the chin touches the breast. If feeding hurts, offer to help her reach a lactation consultant promptly. If she pumps at work, pumping about as often as the baby drinks breast milk can help maintain supply."},
    6:{icon:"💛",title:"Supporting Her Decision",text:"If breastfeeding is hard and she wants to continue, ask what help she wants. If she decides to stop, use formula from the start or combine feeding methods, support her without judgment. The goal is a fed baby and a supported parent."},
    7:{icon:"🤝",title:"Bottle Feeding Together",text:"Giving a bottle of expressed milk or formula can be a chance to bond with the baby. Hold the baby close and watch for signs of hunger and fullness. Follow the baby’s pace and pause when the baby needs a break."},
  },
  es:{
    0:{icon:"🤱",text:"Pregúntale cómo quiere alimentar al bebé y qué ayuda le gustaría recibir. Conocer la lactancia, la extracción de leche y el uso de fórmula puede facilitar que compartan las tareas sin presionarla. Sus planes pueden cambiar."},
    3:{icon:"👐",title:"Tu Rol en Cada Toma",text:"Los recién nacidos comen a menudo, también de noche. Ofrécete a traerle al bebé, ayudarla a ponerse cómoda y tener a mano agua y algo para comer. Puedes ayudar al bebé a eructar, calmarlo después de la toma y encargarte de la limpieza. Pregúntale qué tareas le permitirían descansar más."},
    4:{icon:"📊",title:"Agarre, Producción y Extracción Básicos",text:"Con un buen agarre, el bebé abre bien la boca sobre la areola, con los labios hacia fuera y la barbilla contra el pecho. Si amamantar le duele, ofrécele ayuda para contactar cuanto antes con una especialista en lactancia. Si se extrae leche en el trabajo, hacerlo con una frecuencia similar a la de las tomas de leche materna puede ayudar a mantener la producción."},
    6:{icon:"💛",title:"Apoyar Su Decisión",text:"Si le cuesta amamantar y quiere seguir, pregúntale qué ayuda desea. Si decide dejar de amamantar, usar fórmula desde el principio o combinar ambos métodos, apóyala sin juzgarla. Lo importante es que el bebé esté bien alimentado y que ella se sienta apoyada."},
    7:{icon:"🤝",title:"Alimentar con Biberón Juntos",text:"Darle un biberón de leche materna extraída o de fórmula puede acercarte al bebé. Sostenlo cerca de ti y observa si tiene hambre o ya está satisfecho. Sigue su ritmo y haz una pausa cuando lo necesite."},
  },
  ht:{
    0:{icon:"🤱",text:"Mande l ki jan li vle nouri tibebe a ak ki èd li ta renmen jwenn. Lè w aprann sa w bezwen konnen pou bay tete, ponpe lèt epi bay lèt fòmil, sa ka ede nou pataje travay la san w pa fè presyon sou li. Li ka chanje lide."},
    3:{icon:"👐",title:"Wòl Ou nan Chak Manje",text:"Tibebe ki fèk fèt manje souvan, menm lannuit. Ofri pou w pote tibebe a ba li, ede l alèz epi mete dlo ak yon ti manje toupre l. Ou ka ede tibebe a rann gaz, kalme l apre l fin manje epi fè netwayaj la. Mande l ki travay ou ka fè pou l jwenn plis repo."},
    4:{icon:"📊",title:"Pran tete, pwodiksyon lèt ak itilizasyon ponp",text:"Lè tibebe a byen pran tete, li ouvri bouch li byen laj sou pati fonse ki antoure pwent tete a. Bouch li vire deyò epi manton l touche tete a. Si sa fè l mal lè l ap bay tete, ofri pou w ede l kontakte yon espesyalis nan bay tete san pèdi tan. Si l ap ponpe lèt nan travay, fè sa prèske chak fwa tibebe a ta bwè lèt tete ka ede l kontinye pwodui lèt."},
    6:{icon:"💛",title:"Sipòte Desizyon Li",text:"Si li gen difikilte pou l bay tete men li vle kontinye, mande l ki èd li ta renmen jwenn. Si li deside sispann bay tete, bay lèt fòmil depi nan kòmansman oswa sèvi ak toude metòd yo, soutni l san w pa jije l. Sa k enpòtan se pou tibebe a byen manje epi pou li menm li jwenn sipò."},
    7:{icon:"🤝",title:"Bay Bibwon Ansanm",text:"Lè w bay tibebe a yon bibwon lèt tete yo tire oswa lèt fòmil, se yon okazyon pou nou vin pi pwòch. Kenbe l toupre w epi gade si l grangou oswa si l rasazye. Kite l bwè nan rit pa l epi fè poz lè l bezwen sa."},
  },
  fr:{
    0:{icon:"🤱",text:"Demandez-lui comment elle souhaite nourrir le bébé et quelle aide elle aimerait recevoir. Vous informer sur l’allaitement, le tire-lait et le lait infantile peut vous aider à vous répartir les tâches sans lui mettre de pression. Ses souhaits peuvent changer."},
    3:{icon:"👐",title:"Votre Rôle à Chaque Tétée",text:"Un nouveau-né mange souvent, même la nuit. Proposez de lui amener le bébé, de l’aider à s’installer et de lui préparer de l’eau et une collation. Vous pouvez aider le bébé à faire son rot, l’apaiser après le repas et vous occuper du nettoyage. Demandez-lui ce qui lui permettrait de se reposer davantage."},
    4:{icon:"📊",title:"Mise au Sein, Production et Bases du Tire-lait",text:"Quand le bébé prend bien le sein, sa bouche est grande ouverte sur l’aréole, ses lèvres sont retroussées vers l’extérieur et son menton touche le sein. Si la tétée est douloureuse, proposez-lui de l’aider à joindre rapidement une consultante en lactation. Au travail, tirer son lait à peu près au rythme des prises de lait maternel du bébé peut aider à maintenir la production."},
    6:{icon:"💛",title:"Soutenir Sa Décision",text:"Si elle a des difficultés à allaiter et souhaite continuer, demandez-lui quelle aide elle aimerait recevoir. Si elle décide d’arrêter, d’utiliser du lait infantile dès le départ ou de combiner les deux, soutenez-la sans la juger. L’essentiel est que le bébé soit bien nourri et qu’elle se sente soutenue."},
    7:{icon:"🤝",title:"Donner le Biberon Ensemble",text:"Donner un biberon de lait maternel tiré ou de lait infantile peut créer un moment de complicité avec le bébé. Gardez-le près de vous et observez les signes de faim et de satiété. Suivez son rythme et faites des pauses quand il en a besoin."},
  },
};

export default function PartnerFeedingGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }){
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
  const g=GENERIC_G9[lang]||GENERIC_G9.en;
  const kpis=[
    {label:{en:"Partner support",es:"Apoyo de la pareja",fr:"Soutien du partenaire",ht:"Sipò patnè a"}[lang],value:{en:"Ask what helps",es:"Pregúntale qué le ayuda",fr:"Demandez-lui ce qui l’aide",ht:"Mande l sa k ede l"}[lang]},
    {label:{en:"Typical newborn breastfeeds in 24 hours (CDC)",es:"Tomas de pecho habituales en 24 horas en recién nacidos (CDC)",fr:"Tétées habituelles d’un nouveau-né en 24 heures (CDC)",ht:"Kantite fwa yon tibebe ki fèk fèt konn tete nan 24 èdtan (CDC)"}[lang],value:"8–12"},
    {label:{en:"Feeding options",es:"Opciones de alimentación",fr:"Modes d’alimentation",ht:"Chwa pou nouri tibebe a"}[lang],value:{en:"Breast milk, formula or both",es:"Leche materna, fórmula o ambas",fr:"Lait maternel, lait infantile ou les deux",ht:"Lèt tete, lèt fòmil oswa toude"}[lang]},
    {icon:"🗣️",value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES",color:C.teal},
  ];
  const genDiv=(_icon,title,text)=><Reading title={title} text={text}/>;
  const renderSection=()=>{
    switch(section){
      case 0: return genDiv(g[0].icon,null,g[0].text);
      case 1: return <SecHowWorks lang={lang} C={C}/>;
      case 2: return <SecHard lang={lang} C={C}/>;
      case 3: return genDiv(g[3].icon,g[3].title,g[3].text);
      case 4: return <div className="max-w-prose space-y-3">
        {genDiv(g[4].icon,g[4].title,g[4].text)}
        <p>{milkHandling[lang].clean}</p>
        <p>{milkHandling[lang].store}</p>
      </div>;
      case 5: return <SecFormula lang={lang} C={C}/>;
      case 6: return genDiv(g[6].icon,g[6].title,g[6].text);
      case 7: return genDiv(g[7].icon,g[7].title,g[7].text);
      default: return null;
    }
  };
  const chapter=<GuideReader key={section} guideId="partner-feeding-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={"Feeding Support Guide"} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
