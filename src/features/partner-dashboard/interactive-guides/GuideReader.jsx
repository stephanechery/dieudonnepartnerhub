import React, {createContext,useContext} from "react";
import {ArrowLeft,ArrowRight,BookOpen,ChevronDown,MessageCircle,ShieldAlert,Sun,Moon} from "lucide-react";
import {partnerInteractiveGuides} from "../data/interactiveGuides";
import chrome from "../../language/guide-chrome-translations.json";

const Locale=createContext("en");
const ReaderHeading=createContext("");
const fields={
  "Labor Readiness Guide":["Guía de preparación para el parto","Guide de préparation à l’accouchement","Gid pou prepare akouchman"],
  "Pregnancy Anatomy Guide":["Guía de anatomía del embarazo","Guide d’anatomie de la grossesse","Gid anatomi pandan gwosès"],
  "Feeding Support Guide":["Guía de apoyo a la alimentación del bebé","Guide de soutien à l’alimentation du bébé","Gid pou ede bay tibebe a manje"],
  "Baby Budget and Benefits Guide":["Guía de presupuesto y prestaciones para el bebé","Guide du budget et des aides pour le bébé","Gid sou bidjè ak avantaj pou tibebe a"],
  "Support Village Guide":["Guía de la red de apoyo","Guide du réseau de soutien","Gid sou rezo sipò"],
  "Mental Health Support Guide":["Guía de apoyo a la salud mental","Guide de soutien en santé mentale","Gid sipò pou sante mantal"],
  "Need":["Necesidades","Besoins","Bezwen"],"Want":["Deseos","Envies","Sa ou ta renmen"],
  "About this guide":["Acerca de esta guía","À propos de ce guide","Konsènan gid sa a"],
  "Select language":["Seleccionar idioma","Choisir la langue","Chwazi lang"],
  "Reflect together":["Reflexionen juntos","Réfléchissez ensemble","Reflechi ansanm"],
  "HOW":["Cómo","Comment","Ki jan"],"WHEN":["Cuándo","Quand","Ki lè"],
  "PARTNER TIP":["Consejo para acompañantes","Conseil pour la personne de soutien","Konsèy pou moun k ap bay sipò a"],
  "YOUR ROLE":["Tu papel","Votre rôle","Wòl ou"],"YOUR SPECIFIC ROLE":["Tu papel concreto","Votre rôle concret","Wòl pa w"],
  "SAY":["Qué decir","À dire","Sa pou di"],"INSTEAD":["En su lugar","À la place","Olye de sa"],
  "IMPACT":["Efecto","Effet","Efè"],"YOUR RESPONSE":["Tu respuesta","Votre réponse","Repons ou"],
  "YOUR RULE":["Tu regla","Votre règle","Règ ou"],"CRITICAL RULE":["Regla clave","Règle essentielle","Règ enpòtan"],
  "PREPARATION CHECKLIST":["Lista de preparación","Liste de préparation","Lis preparasyon"],
  "SIGNS TO WATCH FOR IN YOURSELF":["Señales a las que debes prestar atención en ti","Signes à surveiller chez vous","Siy pou w veye lakay ou"],
  "WHAT DOES NOT HELP LONG TERM":["Lo que no ayuda a largo plazo","Ce qui n’aide pas à long terme","Sa ki pa ede alontèm"],
  "HOW TO RESPECT HER CHOICE":["Cómo respetar su decisión","Comment respecter son choix","Ki jan pou w respekte chwa li"],
  "REASONS FAMILIES CHOOSE FORMULA":["Por qué algunas familias eligen la fórmula","Pourquoi des familles choisissent le lait infantile","Rezon ki fè fanmi chwazi lèt fòmil"],
  "SUPPLY & DEMAND  -  THE KEY PRINCIPLE":["Oferta y demanda: el principio clave","L’offre et la demande : le principe clé","Pwodiksyon ak bezwen: prensip kle a"],
  "FEDERAL LAW (US)":["Ley federal de EE. UU.","Loi fédérale américaine","Lwa federal Etazini"],
  "STATE PROGRAMS":["Programas estatales","Programmes des États","Pwogram eta yo"],"NEGOTIATION NOTE":["Sobre la negociación","À propos de la négociation","Sou negosyasyon"],
  "MEAL TRAIN":["Turnos para llevar comidas","Organisation des repas","Òganizasyon repa"],
  "SCRIPTS TO HAVE READY":["Frases para tener a mano","Phrases à préparer","Fraz pou prepare"],
  "WHAT THIS MEANS FOR YOU":["Qué significa para ti","Ce que cela signifie pour vous","Sa sa vle di pou ou"],
  "YOUR ACTION STEPS":["Qué puedes hacer","Ce que vous pouvez faire","Sa ou ka fè"],
  "Say This":["Qué decir","À dire","Sa pou di"],"Avoid This":["Qué evitar","À éviter","Sa pou evite"],
};
function label(key,lang){return fields[key]?.[["es","fr","ht"].indexOf(lang)]||chrome[lang]?.[key]||key;}
export function GuideText({children}){return label(children,useContext(Locale));}
export const palettes={
  light:{card:"#ffffff",cardAlt:"#f1f5f9",inputBg:"#ffffff",text:"#0f172a",muted:"#334155",faint:"#475569",border:"#cbd5e1",accent:"#155e75",teal:"#115e59",purple:"#5b5580",gold:"#854d0e",green:"#166534",red:"#9f1239",orange:"#92400e",blue:"#1e5279",pink:"#85435f"},
  dark:{card:"#0f172a",cardAlt:"#1e293b",inputBg:"#1e293b",text:"#f8fafc",muted:"#e2e8f0",faint:"#cbd5e1",border:"#475569",accent:"#a5f3fc",teal:"#99f6e4",purple:"#ddd6fe",gold:"#fde68a",green:"#a7f3d0",red:"#fecdd3",orange:"#fde68a",blue:"#bae6fd",pink:"#fbcfe8"},
};
export function Reading({title,text}){const heading=useContext(ReaderHeading);return <div className="max-w-prose space-y-3">{title && title!==heading && <h4 className="text-lg font-semibold">{title}</h4>}<p>{text}</p></div>;}
export function Reflection({text}){return <section className="mt-5 space-y-2 border-t border-slate-300 pt-4 dark:border-slate-700"><h4 className="flex items-center gap-2 font-semibold"><MessageCircle aria-hidden="true" size={18}/><GuideText>Reflect together</GuideText></h4><p className="max-w-prose">{text}</p></section>;}
export function Disclosure({open,onClick,children}){return <button type="button" aria-expanded={open} onClick={onClick} className="flex min-h-12 w-full items-center justify-between gap-3 text-left font-bold">{children}<ChevronDown aria-hidden="true" size={18} className={open?"rotate-180":""}/></button>;}
const control="min-h-11 rounded-lg border border-slate-400 bg-white px-3 py-2 text-sm font-semibold dark:bg-slate-800";
export function GuideReader({guideId,section,lang,labels,kpis,children}){
  const guide=partnerInteractiveGuides.find(g=>g.id===guideId);
  const isHelpChapter=guideId==="partner-mentalhealth-guide" && section===5;
  const Icon=isHelpChapter?ShieldAlert:guide?.Icon||BookOpen;
  return <Locale.Provider value={lang}><article data-reader-guide={guideId} data-reader-section={section} lang={lang} className="guide-reader mb-20 min-w-0 space-y-5 rounded-3xl border border-slate-200 bg-white p-4 leading-relaxed text-slate-900 sm:p-6 lg:mb-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
    <header className="flex items-center gap-3"><span className="rounded-xl bg-cyan-50 p-2.5 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200"><Icon size={20} aria-hidden="true"/></span><h3 className="text-2xl font-bold leading-tight">{labels[section]}</h3></header>
    <ReaderHeading.Provider value={labels[section]}><div className={isHelpChapter?"min-w-0 rounded-xl border-l-4 border-amber-600 bg-amber-50 p-4 text-slate-900 dark:border-amber-300 dark:bg-amber-950/40 dark:text-slate-100":"min-w-0"}>{children}</div></ReaderHeading.Provider>
    <details className="border-t border-slate-200 dark:border-slate-700"><summary className="min-h-12 cursor-pointer py-3 font-semibold">{label("About this guide",lang)}</summary>
      <dl>{kpis.map((k,i)=><div key={i} className="flex flex-wrap items-baseline gap-2"><dt className="text-sm">{k.label}</dt><dd className="font-bold">{k.value}</dd></div>)}</dl></details>
  </article></Locale.Provider>;
}
export function Standalone({children,title,lang,dark,toggle,section,labels,changeLanguage,setSection}){
  const Theme=dark?Sun:Moon;
  return <main data-theme={dark?"dark":"light"} lang={lang} className="guide-reader min-h-screen bg-slate-50 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100"><div className="mx-auto max-w-4xl space-y-4">
    <header><p>Dieudonne Partner Hub</p><h1 className="my-2 text-3xl font-bold">{label(title,lang)}</h1><div className="flex flex-wrap gap-2"><button type="button" className={control} onClick={toggle}><Theme aria-hidden="true" size={16} className="mr-1 inline"/>{label(dark?"Light":"Dark",lang)}</button>
    <select aria-label={label("Select language",lang)} className={control} value={lang} onChange={e=>changeLanguage(e.target.value)}>{Object.entries({en:"English",es:"Español",fr:"Français",ht:"Kreyòl"}).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
    <select aria-label={label("Section",lang)} className={control} value={section} onChange={e=>setSection(Number(e.target.value))}>{labels.map((l,i)=><option key={i} value={i}>{i+1}/8 · {l}</option>)}</select></div></header>
    {children}<nav aria-label={label("Section",lang)} className="flex justify-between gap-2">{section>0&&<button className={control} onClick={()=>setSection(section-1)}><ArrowLeft size={16} aria-hidden="true" className="mr-1 inline"/>{labels[section-1]}</button>}{section<7&&<button className={control+" ml-auto"} onClick={()=>setSection(section+1)}>{labels[section+1]}<ArrowRight size={16} aria-hidden="true" className="ml-1 inline"/></button>}</nav>
    <footer className="text-sm">Dieudonne Partner Hub · {{en:"Created by and Researched by",es:"Creación e investigación:",fr:"Création et recherche :",ht:"Kreyasyon ak rechèch:"}[lang]} Chery Talent Management Agency</footer>
  </div></main>;
}
