import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["What Baby Actually Costs","Parental Leave: Know Your Rights","The Money Conversation","Building Your 90-Day Budget","Insurance & Benefits","Financial Stress & Mental Health","Protecting Your Household","Moving Forward Financially"],
  es:["Lo Que el Bebé Realmente Cuesta","Licencia Parental: Conoce tus Derechos","La Conversación del Dinero","Presupuesto de 90 Días","Seguros y Beneficios","Estrés Financiero y Salud Mental","Proteger tu Hogar","Avanzar Financieramente"],
  ht:["Konbyen depans pou tibebe a ka koute","Konje pou paran: Konnen Dwa Ou","Konvèsasyon Lajan","Konstriksyon Bidjè 90 Jou","Asirans ak Benefis","Estrès Finansyè ak Sante Mantal","Pwoteje Kay Ou","Avanse Finansyèlman"],
  fr:["Ce que Coûte Vraiment un Bébé","Congé Parental: Connaître Vos Droits","La Conversation Argent","Construire votre Budget de 90 Jours","Assurance et Avantages","Stress Financier et Santé Mentale","Protéger votre Foyer","Avancer Financièrement"],
};


const COSTS={
  en:{
    title:"What Baby Actually Costs  -  Marketing vs Reality",
    intro:"Use these sample U.S. prices to start a list. They are not national averages or quotes. Check local prices and what you already have.",
    essential:[
      {item:"Safe sleep surface",cost:"$0-250",note:"Choose a firm, flat sleep surface designed for infants. If cost is a concern, ask the care team about local options; availability varies."},
      {item:"Car seat (infant or convertible)",cost:"$80-300",note:"For car trips, install a rear-facing seat in the back. Follow the car seat and vehicle manuals. Ask a certified technician if you need help."},
      {item:"Diapers and wipes",cost:"$80-100/month",note:"Include a monthly amount for diapers and wipes. Compare prices per diaper before choosing a pack size."},
      {item:"Feeding supplies",cost:"$0-300",note:"If you use formula, check local prices. If you plan to pump, ask your insurer which pumps and supplies your plan covers."},
      {item:"Clothing",cost:"$0-100",note:"Start with a few outfits. Check the size and condition of any clothes you receive before buying more."},
      {item:"Pediatric care",cost:"Varies",note:"Ask the plan what well-baby visits cost. CHIP may cover an uninsured child whose family income exceeds the Medicaid limit; your state checks household size, income and other eligibility rules."},
    ],
    skip:[
      "Wipe warmer  -  unnecessary and one more thing to fail at 3 AM",
      "Diaper Genie  -  a regular trash can with a lid works fine",
      "Fancy baby monitor with 10 features  -  basic audio monitor is sufficient",
      "Coordinated nursery furniture sets  -  baby does not care",
      "Baby shoes before walking  -  purely decorative",
      "Changing table: a changing mat on the floor is another option.",
    ],
    first_year:"For the first year, compare one-time purchases with recurring expenses. Ask local child care providers about rates, openings and deposits before choosing a budget.",
    discussion:"Have you compared the actual costs? What is your plan for child care? Which expenses worry you most?",
  },
  es:{
    title:"Lo Que el Bebé Realmente Cuesta  -  Marketing vs Realidad",
    intro:"Usa estos precios de ejemplo de EE. UU. para empezar tu lista. No son promedios nacionales ni cotizaciones. Revisa los precios locales y lo que ya tienen.",
    essential:[
      {item:"Superficie de sueño segura",cost:"$0-250",note:"Elige una superficie firme y plana diseñada para bebés. Si el costo es un problema, pregunta al equipo de salud por las opciones locales; la disponibilidad varía."},
      {item:"Silla de auto (infantil o convertible)",cost:"$80-300",note:"Para viajar en auto, instala la silla orientada hacia atrás en el asiento trasero. Sigue los manuales de la silla y del auto. Si necesitas ayuda, consulta a un técnico certificado."},
      {item:"Pañales y toallitas",cost:"$80-100/mes",note:"Incluye un monto mensual para pañales y toallitas. Compara el precio por pañal antes de elegir el tamaño del paquete."},
      {item:"Suministros de alimentación",cost:"$0-300",note:"Si usan fórmula, revisen los precios locales. Si planea extraerse leche, pregunten a la aseguradora qué extractores y suministros cubre el plan."},
      {item:"Ropa",cost:"$0-100",note:"Empieza con pocas prendas. Revisa la talla y el estado de la ropa que te regalen antes de comprar más."},
      {item:"Atención pediátrica",cost:"Varía",note:"Pregunta al plan cuánto cuestan las visitas de control. CHIP puede cubrir a un menor sin seguro si los ingresos familiares superan el límite de Medicaid; el estado comprueba el tamaño del hogar, los ingresos y otros requisitos."},
    ],
    skip:[
      "Calentador de toallitas  -  innecesario",
      "Cubos de pañales especiales  -  un basurero normal con tapa funciona bien",
      "Monitor de bebé con 10 funciones  -  un monitor de audio básico es suficiente",
      "Conjuntos de muebles de guardería coordinados  -  al bebé no le importa",
      "Zapatos de bebé antes de caminar  -  puramente decorativos",
      "Cambiador: también pueden usar una colchoneta para cambiar al bebé en el suelo.",
    ],
    first_year:"Para el primer año, separa las compras únicas de los gastos recurrentes. Antes de hacer el presupuesto, pregunta por las tarifas, los cupos y los depósitos de las guarderías locales.",
    discussion:"¿Han comparado los costos reales? ¿Cómo organizarán el cuidado infantil? ¿Qué gastos les preocupan más?",
  },
  ht:{
    title:"Konbyen depans pou tibebe a ka koute  -  Maketing vs Reyalite",
    intro:"Men kèk egzanp pri Ozetazini pou ede w fè lis ou. Se pa pri mwayèn pou tout peyi a ni pri yo pwomèt ou. Tcheke pri nan zòn ou an ak sa nou deja genyen.",
    essential:[
      {item:"Sifas dòmi san danje",cost:"$0-250",note:"Chwazi yon sifas ki fèm, plat, epi ki fèt pou tibebe dòmi. Si pri a se yon pwoblèm, mande ekip swen an ki opsyon ki genyen nan zòn nan; disponiblite a varye."},
      {item:"Chèz machin (tibebe oswa konvètibl)",cost:"$80-300",note:"Pou vwayaj nan machin, mete chèz tibebe a sou chèz dèyè a pou tibebe a gade dèyè. Swiv enstriksyon pou chèz la ak machin nan. Si w bezwen èd, mande yon teknisyen sètifye."},
      {item:"Kouchèt ak sèvyèt",cost:"$80-100/mwa",note:"Mete lajan pou kouchèt ak sèvyèt nan bidjè chak mwa. Konpare pri chak grenn kouchèt anvan w chwazi gwosè pake a."},
      {item:"Materyèl pou bay tibebe a manje",cost:"$0-300",note:"Si nou sèvi ak lèt fòmil, tcheke pri nan zòn nan. Si li vle ponpe lèt, mande konpayi asirans lan ki ponp ak materyèl plan an kouvri."},
      {item:"Rad",cost:"$0-100",note:"Kòmanse ak kèk rad. Gade gwosè ak eta rad moun ba ou anvan w achte lòt."},
      {item:"Swen pedyatrik",cost:"Varye",note:"Mande plan an ki pri vizit regilye tibebe a. CHIP ka kouvri yon timoun san asirans si revni fanmi an depase limit Medicaid. Eta a verifye kantite moun nan kay la, revni ak lòt kondisyon."},
    ],
    skip:[
      "Chofè twal bebe  -  pa nesesè",
      "Boubèl espesyal pou kouchèt  -  yon boubèl nòmal ak kouvèkl travay byen",
      "Monitè bebe ak 10 fonksyon  -  yon monitè odyo debaz ase",
      "Sèt mèb pou chanm bebe  -  bebe pa pran swen",
      "Soulye bebe anvan mache  -  dekoratif sèlman",
      "Tab pou chanje kouchèt: nou ka sèvi tou ak yon ti tapi pou chanje tibebe a atè.",
    ],
    first_year:"Pou premye ane a, separe sa n ap achte yon sèl fwa ak depans k ap tounen souvan. Anvan nou fikse bidjè a, mande gadri nan zòn nan konbyen yo chaje, si yo gen plas ak ki depo yo mande.",
    discussion:"Èske nou konpare pri reyèl yo? Ki plan nou genyen pou gadri? Ki depans ki plis enkyete nou?",
  },
  fr:{
    title:"Ce que Coûte Vraiment un Bébé  -  Marketing vs Réalité",
    intro:"Ces exemples de prix aux États-Unis servent à préparer votre liste. Ce ne sont ni des moyennes nationales ni des devis. Vérifiez les prix locaux et ce que vous avez déjà.",
    essential:[
      {item:"Surface de sommeil sécuritaire",cost:"0-250$",note:"Choisissez une surface de sommeil ferme et plane conçue pour les nourrissons. Si le coût pose problème, demandez à l’équipe soignante quelles solutions existent localement ; leur disponibilité varie."},
      {item:"Siège auto (nourrisson ou évolutif)",cost:"80-300$",note:"En voiture, installez le siège bébé dos à la route, sur la banquette arrière. Suivez les notices du siège et du véhicule. Si nécessaire, demandez de l’aide à un technicien certifié."},
      {item:"Couches et lingettes",cost:"80-100$/mois",note:"Prévoyez un budget mensuel pour les couches et les lingettes. Comparez le prix par couche avant de choisir un paquet."},
      {item:"Fournitures d'alimentation",cost:"0-300$",note:"Si vous utilisez du lait infantile, vérifiez les prix locaux. Si elle souhaite tirer son lait, demandez à votre assureur quels tire-laits et accessoires sont couverts."},
      {item:"Vêtements",cost:"0-100$",note:"Commencez par quelques tenues. Vérifiez la taille et l’état des vêtements donnés avant d’en acheter d’autres."},
      {item:"Soins pédiatriques",cost:"Variable",note:"Demandez à l’assureur combien coûtent les visites de suivi du bébé. CHIP peut couvrir un enfant non assuré si le revenu familial dépasse le plafond de Medicaid ; l’État vérifie la taille du foyer, les revenus et les autres conditions."},
    ],
    skip:[
      "Chauffe-lingettes  -  inutile",
      "Poubelle à couches spéciale  -  une poubelle ordinaire avec couvercle fonctionne bien",
      "Moniteur bébé avec 10 fonctions  -  un moniteur audio de base est suffisant",
      "Ensembles de meubles de chambre coordonnés  -  le bébé s'en moque",
      "Chaussures de bébé avant de marcher  -  purement décoratives",
      "Table à langer : vous pouvez aussi utiliser un matelas à langer posé au sol.",
    ],
    first_year:"Pour la première année, distinguez les achats ponctuels des dépenses régulières. Renseignez-vous sur les tarifs, les places disponibles et les acomptes des services de garde avant de fixer votre budget.",
    discussion:"Avez-vous comparé les coûts réels ? Comment prévoyez-vous de faire garder le bébé ? Quelles dépenses vous inquiètent le plus ?",
  },
};

const LEAVE={
  en:{
    title:"Parental Leave: Know Your Rights Before You Need Them",
    intro:"Before the birth, check what leave you may qualify for, which days are paid and what you can request.",
    federal:"Either parent may qualify for up to 12 workweeks of unpaid, job-protected FMLA leave in a 12-month period, including bonding during the first year after birth. Covered employers include public agencies, elementary and secondary schools, and private employers with at least 50 employees in 20 workweeks this or last calendar year. Generally, you must have worked for the employer for at least 12 months, worked at least 1,250 hours in the 12 months before leave, and work at a site where the employer has at least 50 employees within 75 miles. Ask HR how the rules apply to you.",
    state_note:"Some states offer paid family leave. Check your state agency’s rules for eligibility, pay and how to apply; state benefits and federal job protection are separate.",
    employer_note:"Some employers offer paid parental leave beyond legal requirements. Review your employee handbook or ask HR specifically. Do this during pregnancy, not after.",
    steps:[
      "Locate your employee handbook and read the parental leave policy completely",
      "Ask HR about forms. For foreseeable FMLA leave, give at least 30 days’ notice when possible; otherwise notify the employer as soon as practicable.",
      "How much time can you take? Is it paid in full, in part or unpaid? Do you need to use paid time off first?",
      "If your partner's employer offers leave, understand their policy too",
      "If you work for yourself, estimate how time away from work will affect your income.",
      "Confirm the details directly with human resources.",
    ],
    negotiation:"If your employer offers less leave than you need, consider negotiating additional unpaid time, remote work flexibility, or a phased return to work. Ask which options are available before the birth.",
    discussion:"Have you read your parental leave policy? Do you know how many weeks you are entitled to and whether they are paid? Have you talked to HR yet?",
  },
  es:{
    title:"Licencia Parental: Conoce tus Derechos Antes de Necesitarlos",
    intro:"Antes del nacimiento, averigua qué permisos puedes solicitar, qué días son pagados y qué opciones puedes negociar.",
    federal:"Cualquiera de los padres puede reunir los requisitos para hasta 12 semanas laborales de licencia sin sueldo con protección del empleo en un período de 12 meses, incluso para cuidar al bebé durante su primer año. La FMLA abarca organismos públicos, escuelas primarias y secundarias y empleadores privados con al menos 50 empleados durante 20 semanas laborales del año calendario actual o anterior. Por lo general, debes llevar al menos 12 meses con ese empleador, haber trabajado al menos 1.250 horas en los 12 meses anteriores a la licencia y trabajar en un centro con al menos 50 empleados del mismo empleador en un radio de 75 millas. Consulta tu caso con recursos humanos.",
    state_note:"Algunos estados ofrecen licencia familiar remunerada. Consulta con la agencia estatal quién puede solicitarla, cuánto paga y cómo se solicita. La prestación estatal y la protección federal del empleo son distintas.",
    employer_note:"Algunos empleadores ofrecen licencia parental pagada más allá de los requisitos legales. Revisa tu manual del empleado o pregunta a RRHH específicamente.",
    steps:[
      "Localiza tu manual del empleado y lee la política de licencia parental completamente",
      "Pregunta a recursos humanos qué formularios necesitas. Si la licencia FMLA es previsible, avisa con al menos 30 días de anticipación cuando sea posible; de lo contrario, avisa lo antes posible.",
      "¿Cuánto tiempo puedes tomar? ¿La licencia es pagada, parcialmente pagada o sin sueldo? ¿Debes usar primero tus días libres pagados?",
      "Si el empleador de tu pareja ofrece licencia, comprende también su política",
      "Si trabajas por cuenta propia, calcula cómo afectará el tiempo libre a tus ingresos.",
      "Confirma los detalles directamente con recursos humanos.",
    ],
    negotiation:"Si tu empleador ofrece menos licencia de lo que necesitas, considera negociar tiempo no remunerado adicional, flexibilidad de trabajo remoto o un regreso gradual al trabajo.",
    discussion:"¿Has leído tu política de licencia parental? ¿Sabes cuántas semanas tienes derecho y si son pagadas? ¿Ya hablaste con RRHH?",
  },
  ht:{
    title:"Konje pou paran: Konnen Dwa Ou Anvan Ou Bezwen Yo",
    intro:"Anvan nesans lan, tcheke ki konje ou ka jwenn, ki jou yo peye ak ki lòt aranjman ou ka mande.",
    federal:"Chak paran ka kalifye pou jiska 12 semèn travay konje san salè anba FMLA, san li pa pèdi travay li, nan yon peryòd 12 mwa. Sa ka sèvi pou pase tan ak tibebe a nan premye ane apre nesans. Lwa a kouvri ajans piblik, lekòl primè ak segondè, ak anplwayè prive ki gen omwen 50 anplwaye pandan 20 semèn travay nan ane sivil sa a oswa ane anvan an. An jeneral, fòk ou gen omwen 12 mwa ap travay pou anplwayè a, ou te travay omwen 1 250 èdtan nan 12 mwa anvan konje a, epi gen omwen 50 anplwaye menm anplwayè a nan yon distans 75 mil ak kote w travay la. Mande sèvis pèsonèl la ki règ ki aplike pou ou.",
    state_note:"Gen eta ki ofri konje familyal peye. Mande ajans eta w la kiyès ki kalifye, konbyen yo peye ak kijan pou w fè demann lan. Èd eta a ak pwoteksyon djòb anba lwa federal la se de bagay diferan.",
    employer_note:"Kèk anplwayè ofri konje pou paran peye pi lwen pase egzijans legal. Revize manyèl anplwaye ou oswa mande RH espesyalman.",
    steps:[
      "Jwenn manyèl anplwaye ou epi li politik konje pou paran la nèt",
      "Mande sèvis pèsonèl la ki fòm pou ranpli. Si w konnen w ap bezwen konje FMLA, avèti anplwayè a omwen 30 jou davans lè sa posib. Sinon, fè l konnen pi vit ou kapab.",
      "Konbyen tan konje ou ka pran? Èske w ap touche tout salè w, yon pati ladan l oswa anyen? Èske w oblije sèvi ak jou konje peye ou yo anvan?",
      "Si anplwayè patnè ou ofri konje, konprann politik li tou",
      "Si w ap travay pou kont ou, kalkile ki jan tan ou pap travay la ap afekte revni w.",
      "Konfime detay yo dirèkteman ak sèvis pèsonèl la.",
    ],
    negotiation:"Si anplwayè ou ofri mwens konje pase ou bezwen, konsidere negosye tan san peye siplemantè, fleksibilite travay adistans, oswa yon retounen gradyèl nan travay.",
    discussion:"Eske ou te li politik konje pou paran ou? Eske ou konnen konbyen semèn ou gen dwa ak si yo peye? Eske ou te pale ak RH deja?",
  },
  fr:{
    title:"Congé Parental: Connaître Vos Droits Avant d'en Avoir Besoin",
    intro:"Avant la naissance, renseignez-vous sur vos droits aux congés, les jours rémunérés et les aménagements possibles.",
    federal:"Chaque parent peut avoir droit à un maximum de 12 semaines de travail de congé non rémunéré avec protection de l’emploi sur 12 mois, notamment pour s’occuper du bébé durant sa première année. La FMLA couvre les organismes publics, les écoles primaires et secondaires et les employeurs privés comptant au moins 50 salariés pendant 20 semaines de travail de l’année civile en cours ou précédente. En règle générale, il faut avoir travaillé au moins 12 mois pour cet employeur, avoir effectué au moins 1 250 heures dans les 12 mois précédant le congé et travailler sur un site autour duquel l’employeur compte au moins 50 salariés dans un rayon de 75 miles. Demandez aux ressources humaines quelles règles s’appliquent à vous.",
    state_note:"Certains États proposent un congé familial rémunéré. Renseignez-vous auprès de l’agence de votre État sur les conditions, le montant et la demande. L’indemnité de l’État et la protection fédérale de l’emploi sont distinctes.",
    employer_note:"Certains employeurs offrent des congés parentaux payés au-delà des exigences légales. Consultez votre manuel de l'employé ou demandez spécifiquement aux RH.",
    steps:[
      "Localisez votre manuel de l'employé et lisez complètement la politique de congé parental",
      "Demandez aux ressources humaines quels formulaires remplir. Pour un congé FMLA prévisible, prévenez l’employeur au moins 30 jours à l’avance si possible ; sinon, informez-le dès que possible.",
      "Quelle durée de congé pouvez-vous prendre ? Sera-t-il rémunéré en totalité, en partie ou pas du tout ? Devez-vous d’abord utiliser des congés payés ?",
      "Si l'employeur de votre partenaire offre un congé, comprenez également sa politique",
      "Si vous travaillez à votre compte, estimez la baisse de revenus pendant votre absence.",
      "Confirmez les modalités directement auprès des ressources humaines.",
    ],
    negotiation:"Si votre employeur offre moins de congé que nécessaire, envisagez de négocier du temps non payé supplémentaire, de la flexibilité de travail à distance ou un retour progressif au travail.",
    discussion:"Avez-vous lu votre politique de congé parental? Savez-vous à combien de semaines vous avez droit et si elles sont payées? Avez-vous déjà parlé aux RH?",
  },
};

const BUDGET={
  en:{
    title:"The 90-Day Postpartum Budget",
    intro:"Plan for the first 90 days after birth. Check your leave income and add the new bills you expect. Replace the example costs with local prices.",
    categories:[
      {cat:"Income",items:["Check what your take-home pay will be during leave","Factor in your partner's leave income","Identify any government benefits you may qualify for: SNAP, WIC, Medicaid, CHIP","Note any savings you plan to draw down"]},
      {cat:"Fixed Expenses",items:["Rent or mortgage","Car payment and insurance","Health coverage: ask the plan how and when to enroll the baby","Utilities","Debt payments"]},
      {cat:"New Baby Expenses",items:["Diapers and wipes: $80-100/month","Formula if used: $150-250/month","Pediatric visits and copays","Any medications or supplements","Childcare if returning to work"]},
      {cat:"Recovery Expenses",items:["Postpartum supplies on your care team’s list","Feeding support if needed: ask the plan about coverage and fees","Mental health support if needed","Meal preparation or delivery"]},
    ],
    rule:"If you can, choose an amount to set aside for unexpected costs. Even a small start counts. Adjust it as your income and expenses change.",
    discussion:"Have you built a 90-day postpartum budget? What is the biggest financial gap you need to close before the birth? What resources have you not fully explored?",
  },
  es:{
    title:"El Presupuesto de 90 Días Postparto",
    intro:"Planifiquen los primeros 90 días después del parto. Revisen qué ingresos recibirán durante la licencia y qué gastos nuevos esperan. Sustituyan los ejemplos por precios locales.",
    categories:[
      {cat:"Ingresos",items:["Calcula tu sueldo neto durante la licencia","Considera los ingresos de licencia de tu pareja","Comprueba si reúnes los requisitos para: SNAP, WIC, Medicaid, CHIP","Ahorros que piensan utilizar"]},
      {cat:"Gastos Fijos",items:["Alquiler o hipoteca","Pago de auto y seguro","Seguro de salud: pregunta al plan cómo y cuándo inscribir al bebé","Servicios públicos","Pagos de deudas"]},
      {cat:"Gastos del Nuevo Bebé",items:["Pañales y toallitas: $80-100/mes","Fórmula si se usa: $150-250/mes","Visitas pediátricas y copagos","Medicamentos o suplementos","Cuidado infantil si regresa al trabajo"]},
      {cat:"Gastos de Recuperación",items:["Artículos para el posparto recomendados por el equipo de atención","Apoyo para alimentar al bebé si hace falta: pregunta al seguro por la cobertura y los costos","Apoyo de salud mental si es necesario","Preparación o entrega de comidas"]},
    ],
    rule:"Si pueden, decidan cuánto reservar para imprevistos. Incluso una cantidad pequeña ayuda. Ajústenla cuando cambien los ingresos y gastos.",
    discussion:"¿Has construido un presupuesto postparto de 90 días? ¿Cuál es la mayor brecha financiera que necesitas cerrar antes del nacimiento? ¿Qué otros recursos podrían explorar?",
  },
  ht:{
    title:"Bidjè 90 Jou Apre Akouchman",
    intro:"Fè yon plan pou 90 premye jou apre nesans lan. Gade konbyen lajan n ap resevwa pandan konje a ak ki depans anplis n ap genyen. Ranplase pri egzanp yo ak pri nan zòn nou an.",
    categories:[
      {cat:"Revni",items:["Kalkile lajan w ap touche apre dediksyon pandan konje a","Konsidere revni konje patnè ou","Idantifye nenpòt benefis gouvènman ou ka kalifye pou: SNAP, WIC, Medicaid, CHIP","Ekonomi nou konte itilize"]},
      {cat:"Depans Fiks",items:["Lwaye oswa ipotèk","Peman machin ak asirans","Asirans sante: mande plan an kijan ak kilè pou enskri tibebe a","Sèvis piblik","Peman dèt"]},
      {cat:"Nouvo Depans Bebe",items:["Kouchèt ak sèvyèt: $80-100/mwa","Lèt fòmil si nou sèvi avè l: $150-250/mwa","Vizit pedyatrik ak ko-peman","Medikaman oswa sipleman","Gadri si tounen nan travay"]},
      {cat:"Depans Rekiperasyon",items:["Materyèl ekip swen an rekòmande pou apre akouchman","Èd pou bay tibebe a manje si sa nesesè: mande asirans lan sa li kouvri ak pri yo","Sipò pou sante mantal si sa nesesè","Preparasyon oswa livrezon manje"]},
    ],
    rule:"Si nou kapab, chwazi yon kantite lajan pou mete sou kote pou depans nou pa t prevwa. Menm yon ti kòb konte. Ajiste montan an lè revni ak depans nou chanje.",
    discussion:"Eske ou te konstwi yon bidjè apre akouchman 90 jou? Ki pi gwo twou finansyè ou bezwen fèmen anvan nesans? Ki lòt resous nou ka chèche?",
  },
  fr:{
    title:"Le Budget Post-partum de 90 Jours",
    intro:"Préparez le budget des 90 premiers jours après la naissance. Estimez vos revenus pendant le congé et les nouvelles dépenses. Remplacez les exemples par les prix locaux.",
    categories:[
      {cat:"Revenus",items:["Calculez votre revenu net pendant le congé","Tenez compte des revenus de congé de votre partenaire","Identifiez les aides auxquelles vous pourriez avoir droit : SNAP, WIC, Medicaid et CHIP","Épargne que vous prévoyez d’utiliser"]},
      {cat:"Dépenses Fixes",items:["Loyer ou hypothèque","Paiement de voiture et assurance","Assurance maladie : demandez à l’assureur comment et quand inscrire le bébé","Factures","Remboursements de dettes"]},
      {cat:"Nouvelles Dépenses Bébé",items:["Couches et lingettes: 80-100$/mois","Lait infantile si vous en utilisez: 150-250$/mois","Visites pédiatriques et quotes-parts","Médicaments ou compléments","Garde si retour au travail"]},
      {cat:"Dépenses de Récupération",items:["Fournitures conseillées par l’équipe soignante après la naissance","Aide à l’alimentation du bébé si besoin : vérifiez la prise en charge et les frais","Soutien en santé mentale si nécessaire","Préparation ou livraison de repas"]},
    ],
    rule:"Si possible, choisissez une somme à mettre de côté pour les imprévus. Même une petite somme compte. Ajustez-la en fonction de vos revenus et de vos dépenses.",
    discussion:"Avez-vous établi un budget post-partum de 90 jours? Quel est le plus grand écart financier que vous devez combler avant la naissance? Quelles autres ressources pourriez-vous explorer ?",
  },
};

function DiscBox({text}){return <Reflection text={text}/>;}

function SecCosts({lang,C}){
  const d=COSTS[lang];
  const [tab,setTab]=useState("need");
  return <div>
    <div style={{background:C.accent+"0d",border:"1px solid "+C.accent+"28",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>

    </div>
    <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:18}}>
      {[{v:"need",l:lang==="en"?"What You Need":lang==="es"?"Lo Que Necesitas":lang==="ht"?"Sa Ou Bezwen":"Ce Dont Vous Avez Besoin",c:C.green},
        {v:"skip",l:lang==="en"?"What to Skip":lang==="es"?"Lo Que Omitir":lang==="ht"?"Sa Pou Pase":"Ce qu'il Faut Ignorer",c:C.orange}].map(o=>(
        <button type="button" aria-pressed={tab===o.v} key={o.v} onClick={()=>setTab(o.v)} style={{background:tab===o.v?o.c+"20":C.inputBg,border:"1px solid "+(tab===o.v?o.c:C.border),borderRadius:20,padding:"6px 18px",fontSize:16,fontFamily:"inherit",color:tab===o.v?o.c:C.muted,cursor:"pointer"}}><GuideText>{o.l}</GuideText></button>
      ))}

    </div>
    {tab==="need"&&d.essential.map((item,i)=><div key={i} style={{background:C.card,border:"1px solid "+C.green+"20",borderRadius:12,padding:"12px 16px",marginBottom:9}}>
      <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
        <div style={{fontFamily:"inherit",fontSize:16,fontWeight:700,color:C.green}}>{item.item}</div>
        <div style={{fontSize:13,color:C.accent,fontFamily:"inherit",flexShrink:0,marginLeft:8}}>{item.cost}</div>
      </div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.55,margin:0}}>{item.note}</p>
    </div>)}
    {tab==="skip"&&d.skip.map((item,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:8,background:C.orange+"08",border:"1px solid "+C.orange+"22",borderRadius:10,padding:"10px 14px"}}>
      <div style={{width:4,height:4,borderRadius:"50%",background:C.orange,flexShrink:0,marginTop:5}}/>
      <span style={{fontSize:16,color:C.muted,lineHeight:1.55}}>{item}</span>
    </div>)}
    <div style={{background:C.blue+"0a",border:"1px solid "+C.blue+"22",borderRadius:12,padding:14,marginTop:16,marginBottom:14}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.first_year}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecLeave({lang,C}){
  const d=LEAVE[lang];
  return <div>
    <div style={{background:C.teal+"0d",border:"1px solid "+C.teal+"25",borderRadius:12,padding:16,marginBottom:16}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    <div style={{background:C.card,border:"1px solid "+C.border,borderRadius:12,padding:16,marginBottom:12}}>
      <div style={{fontSize:13,color:C.teal,fontFamily:"inherit",marginBottom:6}}><GuideText>FEDERAL LAW (US)</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.federal}</p>
      <a className="mt-2 inline-flex min-h-11 items-center underline" href="https://www.dol.gov/agencies/whd/fmla/faq">U.S. Department of Labor · FMLA</a>
    </div>
    <div style={{background:C.blue+"0a",border:"1px solid "+C.blue+"22",borderRadius:12,padding:14,marginBottom:12}}>
      <div style={{fontSize:13,color:C.blue,fontFamily:"inherit",marginBottom:6}}><GuideText>STATE PROGRAMS</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.state_note}</p>
      <p className="mt-3">{d.employer_note}</p>
    </div>
    <div style={{marginBottom:16}}>
      <div style={{fontSize:13,color:C.accent,fontFamily:"inherit",letterSpacing:"0.15em",marginBottom:10}}><GuideText>YOUR ACTION STEPS</GuideText></div>
      {d.steps.map((s,i)=><div key={i} style={{display:"flex",gap:10,marginBottom:9}}>
        <div style={{width:22,height:22,borderRadius:"50%",flexShrink:0,background:C.accent+"20",border:"1px solid "+C.accent+"35",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:C.accent,fontFamily:"inherit",fontWeight:700}}>{i+1}</div>
        <span style={{fontSize:16,color:C.muted,lineHeight:1.55}}>{s}</span>
      </div>)}
    </div>
    <div style={{background:C.green+"0a",border:"1px solid "+C.green+"22",borderRadius:12,padding:14,marginBottom:14}}>
      <div style={{fontSize:13,color:C.green,fontFamily:"inherit",marginBottom:6}}><GuideText>NEGOTIATION NOTE</GuideText></div>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.negotiation}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function SecBudget({lang,C}){
  const d=BUDGET[lang];
  const [open,setOpen]=useState(null);
  const clrs=[C.green,C.blue,C.accent,C.purple];
  return <div>
    <div style={{background:C.green+"0d",border:"1px solid "+C.green+"25",borderRadius:12,padding:16,marginBottom:20}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.intro}</p>
    </div>
    {d.categories.map((cat,i)=>{
      const clr=clrs[i]; const isOpen=open===i;
      return <div key={i} className="mb-2 rounded-xl border border-slate-300 px-4 dark:border-slate-600"><Disclosure open={isOpen} onClick={()=>setOpen(isOpen?null:i)}>{cat.cat}</Disclosure>
        {isOpen&&<div style={{marginTop:14,paddingTop:14,borderTop:"1px solid "+clr+"20"}}>
          {cat.items.map((item,j)=><div key={j} style={{display:"flex",gap:8,marginBottom:7}}>
            <div style={{width:4,height:4,borderRadius:"50%",background:clr,flexShrink:0,marginTop:5}}/>
            <span style={{fontSize:16,color:C.muted,lineHeight:1.55}}>{item}</span>
          </div>)}
        </div>}
      </div>;
    })}
    <div style={{background:C.orange+"0a",border:"1px solid "+C.orange+"22",borderRadius:12,padding:14,marginBottom:14}}>
      <p style={{fontSize:16,color:C.muted,lineHeight:1.65,margin:0}}>{d.rule}</p>
    </div>
    <DiscBox text={d.discussion} C={C}/>
  </div>;
}

function BenefitSources({lang}) {
  return <details className="border-t pt-2"><summary className="cursor-pointer py-2 font-semibold">{{en:"Official sources",es:"Fuentes oficiales",ht:"Sous ofisyèl",fr:"Sources officielles"}[lang]}</summary><ul className="space-y-1">{[
    ["HealthCare.gov · Marketplace, Medicaid, CHIP","https://www.healthcare.gov/what-if-im-pregnant-or-plan-to-get-pregnant/"],
    ["U.S. Department of Labor · HIPAA","https://www.dol.gov/node/25144"],
    ["Medicaid.gov · CHIP","https://www.medicaid.gov/chip/chip-eligibility-enrollment"],
    ["USDA · WIC","https://wicworks.fns.usda.gov/sites/default/files/media/document/Certification%20and%20Eligibility%20Resource%20and%20Best%20Practices%20Guide%20-%20508%20FINAL.pdf"],
    ["USDA · SNAP","https://www.fns.usda.gov/snap/recipient/eligibility"],
  ].map(([label,href])=><li key={href}><a className="inline-flex min-h-11 items-center underline" href={href}>{label}</a></li>)}</ul></details>;
}

const GENERIC_TEXT={
  en:{
    0:{icon:"💰",text:"Talk through the first few months together. A change in income can matter as much as the price of baby supplies. Start with what you have and decide what can wait."},
    2:{icon:"💬",title:"The Money Conversation",text:"Who pays which bills? Who tracks the budget? What happens if one of you stops working? How will you make financial decisions together? Talk about what matters to each of you before deciding who handles each task."},
    4:{icon:"🛡️",title:"Insurance and Benefits You May Be Missing",paragraphs:["After birth, an eligible family generally has 60 days to enroll through the Health Insurance Marketplace. For an employer group plan that covers dependents, eligible families have at least 30 days to request enrollment. Ask the plan directly about its deadline and how to add the baby.","Medicaid and CHIP accept applications year-round. Eligibility depends on state rules, household size, income and other requirements. CHIP may cover eligible uninsured children whose family income is too high for Medicaid. For food support, ask your state about SNAP. WIC serves eligible people during pregnancy, after birth (up to six months if not breastfeeding, or through the baby’s first birthday if breastfeeding), and children under five. A WIC office checks residence, income eligibility and nutrition risk.","Ask your insurer which lactation and mental health services are covered and which providers are in network. If offered at work, ask how a dependent care FSA works and what life or disability insurance would cover before deciding."]},
    5:{icon:"🧠",title:"Financial Stress and Mental Health",text:"If money feels tight, talk about the expense that worries you most. Agree on one step together. Ask a community organization or credit union about financial counseling and any fees. You can also talk with your care team if stress is affecting daily life."},
    6:{icon:"🏠",title:"Protecting Your Household",text:"Review your beneficiaries and any will with a qualified adviser if needed. Make a list of emergency contacts and where to find important documents. Keep passwords and account numbers out of shared notes. Use a password manager to protect your logins."},
    7:{icon:"🌅",title:"Moving Forward Financially",text:"Compare leave, insurance and expected bills together. Which expense still feels uncertain? Choose one price to check or one question to ask this week, then revisit your plan when circumstances change."},
  },
  es:{
    0:{icon:"💰",text:"Hablen de los primeros meses. Un cambio en los ingresos puede importar tanto como el precio de los artículos para el bebé. Revisen lo que tienen y decidan qué puede esperar."},
    2:{icon:"💬",title:"La Conversación del Dinero",text:"¿Quién paga cada factura? ¿Quién lleva el presupuesto? ¿Qué harán si uno de los dos deja de trabajar? ¿Cómo tomarán juntos las decisiones económicas? Hablen de lo que le importa a cada uno antes de repartirse las tareas."},
    4:{icon:"🛡️",title:"Seguros y Beneficios que Puedes Estar Perdiendo",paragraphs:["Después del nacimiento, una familia que reúne los requisitos suele tener 60 días para inscribirse en el Mercado de Seguros Médicos. Si el plan colectivo del empleador cubre dependientes, las familias que reúnen los requisitos disponen de al menos 30 días para solicitar la inscripción. Pregunta al plan cuál es su plazo y cómo añadir al bebé.","Se puede solicitar Medicaid o CHIP todo el año. La elegibilidad depende de las reglas del estado, el tamaño del hogar, los ingresos y otros requisitos. CHIP puede cubrir a menores sin seguro que reúnen los requisitos y cuyos ingresos familiares superan el límite de Medicaid. Para ayuda con alimentos, pregunta al estado por SNAP. WIC atiende a personas que reúnen los requisitos durante el embarazo y después del parto (hasta seis meses si no amamantan, o hasta que el bebé cumpla un año si amamantan), y a menores de cinco años. La oficina de WIC comprueba la residencia, los requisitos de ingresos y el riesgo nutricional.","Pregunta al seguro qué servicios de lactancia y salud mental cubre y qué profesionales están en su red. Si tu empleador ofrece una cuenta FSA para el cuidado de dependientes o seguros de vida o incapacidad, pregunta cómo funcionan antes de decidir."]},
    5:{icon:"🧠",title:"Estrés Financiero y Salud Mental",text:"Si el dinero no alcanza, hablen del gasto que más les preocupa y acuerden un primer paso. Pregunten en una organización comunitaria o cooperativa de crédito por la orientación financiera y su costo. Si el estrés afecta su vida diaria, también pueden hablar con el equipo de atención."},
    6:{icon:"🏠",title:"Proteger tu Hogar",text:"Revisen sus beneficiarios y el testamento, si lo tienen, con ayuda profesional si hace falta. Anoten los contactos de emergencia y dónde encontrar los documentos importantes. No incluyan contraseñas ni números de cuenta en notas compartidas. Usen un gestor de contraseñas para proteger sus accesos."},
    7:{icon:"🌅",title:"Avanzar Financieramente",text:"Revisen juntos la licencia, el seguro y los gastos previstos. ¿Qué gasto sigue siendo incierto? Elijan un precio que averiguar o una pregunta que hacer esta semana. Ajusten el plan cuando cambien las circunstancias."},
  },
  ht:{
    0:{icon:"💰",text:"Pale ansanm sou premye mwa yo. Yon chanjman nan revni ka gen menm enpak ak pri bagay tibebe a bezwen. Gade sa nou deja genyen epi deside sa ki ka tann."},
    2:{icon:"💬",title:"Konvèsasyon Lajan",text:"Kiyès k ap peye chak bòdwo? Kiyès k ap suiv bidjè a? Kisa n ap fè si youn nan nou sispann travay? Ki jan n ap pran desizyon sou lajan ansanm? Pale sou sa ki enpòtan pou nou chak anvan nou separe travay yo."},
    4:{icon:"🛡️",title:"Asirans ak Benefis Ou Ka Rate",paragraphs:["Apre nesans, yon fanmi ki kalifye gen an jeneral 60 jou pou enskri sou Marketplace, mache asirans sante a. Pou yon plan asirans gwoup nan travay ki kouvri moun sou kont ou, fanmi ki kalifye yo gen omwen 30 jou pou mande enskripsyon. Mande plan an ki dat limit li epi kijan pou ajoute tibebe a.","Ou ka fè demann Medicaid oswa CHIP nenpòt lè nan ane a. Kalifikasyon depann de règ eta a, kantite moun nan kay la, revni ak lòt kondisyon. CHIP ka kouvri timoun san asirans ki kalifye lè revni fanmi an depase limit Medicaid. Pou èd ak manje, mande eta w sou SNAP. WIC sèvi moun ki kalifye pandan gwosès ak apre akouchman (jiska sis mwa si yo pa bay tete, oswa jiskaske tibebe a gen ennan si yo bay tete), epi timoun ki poko gen senkan. Biwo WIC la verifye kote ou rete, kondisyon sou revni ak risk ki gen rapò ak nitrisyon.","Mande asirè a ki sèvis pou bay tete ak pou sante mantal li kouvri, epi ki pwofesyonèl ki nan rezo li. Si travay ou ofri yon kont FSA pou swen moun sou kont ou, asirans lavi oswa asirans pou enkapasite travay, mande kijan yo fonksyone anvan ou deside."]},
    5:{icon:"🧠",title:"Estrès Finansyè ak Sante Mantal",text:"Si lajan sere, pale sou depans ki pi enkyete nou epi chwazi yon premye etap ansanm. Mande yon òganizasyon nan kominote a oswa yon koperativ kredi si yo bay konsèy sou lajan epi si gen frè. Si estrès la afekte lavi nou chak jou, nou ka pale ak ekip swen an tou."},
    6:{icon:"🏠",title:"Pwoteje Kay Ou",text:"Revize non benefisyè nou yo ak testaman nou si nou genyen youn. Si sa nesesè, chèche konsèy yon pwofesyonèl ki kalifye. Ekri kiyès pou rele nan ijans ak kote dokiman enpòtan yo ye. Pa mete modpas ni nimewo kont nan nòt nou pataje. Sèvi ak yon zouti pou jere modpas pou pwoteje kont nou yo."},
    7:{icon:"🌅",title:"Avanse Finansyèlman",text:"Gade konje, asirans ak depans nou prevwa yo ansanm. Ki depans nou poko fin sèten sou li? Chwazi yon pri pou nou verifye oswa yon kesyon pou nou poze semèn sa a. Revize plan an lè sitiyasyon an chanje."},
  },
  fr:{
    0:{icon:"💰",text:"Parlez ensemble des premiers mois. Une variation de revenu peut peser autant que les achats pour le bébé. Faites le point sur ce que vous avez déjà et décidez de ce qui peut attendre."},
    2:{icon:"💬",title:"La Conversation Argent",text:"Qui paie quelles factures ? Qui suit le budget ? Que ferez-vous si l’un de vous arrête de travailler ? Comment prendrez-vous les décisions financières ensemble ? Parlez de vos priorités avant de répartir les tâches."},
    4:{icon:"🛡️",title:"Assurance et Avantages que Vous Manquez Peut-être",paragraphs:["Après la naissance, une famille admissible dispose en général de 60 jours pour s’inscrire sur le marché de l’assurance santé (Marketplace). Si le régime collectif de l’employeur couvre les personnes à charge, les familles admissibles ont au moins 30 jours pour demander l’inscription. Demandez à l’assureur quel délai s’applique et comment ajouter le bébé.","Les demandes de Medicaid et de CHIP sont ouvertes toute l’année. L’admissibilité dépend des règles de l’État, de la taille du foyer, de ses revenus et d’autres conditions. CHIP peut couvrir des enfants non assurés admissibles dont le revenu familial dépasse le plafond de Medicaid. Pour une aide alimentaire, renseignez-vous auprès de l’État sur SNAP. WIC s’adresse aux personnes admissibles pendant la grossesse et après la naissance (jusqu’à six mois sans allaitement, ou jusqu’au premier anniversaire du bébé en cas d’allaitement), ainsi qu’aux enfants de moins de cinq ans. Le bureau WIC vérifie la résidence, les conditions de revenus et le risque nutritionnel.","Demandez à l’assureur quels services d’allaitement et de santé mentale sont couverts et quels professionnels font partie du réseau. Si votre employeur propose un compte FSA pour la garde des personnes à charge, une assurance vie ou invalidité, renseignez-vous sur leur fonctionnement avant de décider."]},
    5:{icon:"🧠",title:"Stress Financier et Santé Mentale",text:"Si le budget est serré, parlez de la dépense qui vous inquiète le plus. Décidez ensemble d’une première action. Renseignez-vous auprès d’une association ou d’une coopérative de crédit sur les conseils budgétaires et leur coût. Si le stress perturbe votre quotidien, vous pouvez aussi en parler à l’équipe soignante."},
    6:{icon:"🏠",title:"Protéger votre Foyer",text:"Vérifiez vos bénéficiaires et votre éventuel testament avec un professionnel qualifié si nécessaire. Notez les contacts d’urgence et l’emplacement des documents importants. Gardez les mots de passe et les numéros de compte hors des notes partagées. Utilisez un gestionnaire de mots de passe pour protéger vos accès."},
    7:{icon:"🌅",title:"Avancer Financièrement",text:"Passez en revue ensemble les congés, l’assurance et les dépenses prévues. Quelle dépense reste incertaine ? Choisissez un prix à vérifier ou une question à poser cette semaine. Adaptez votre plan si la situation change."},
  },
};

export default function PartnerFinanceGuide({ darkMode, onToggleTheme, language = "en", onLanguageChange = () => {}, activeSection = 0, embedded = false, onSectionLabelsChange }){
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
  const g=GENERIC_TEXT[lang]||GENERIC_TEXT.en;
  const kpis=[
    {value: {en:"Up to 12 weeks",es:"Hasta 12 semanas",ht:"Jiska 12 semèn",fr:"Jusqu’à 12 semaines"}[lang],label:{en:"FMLA if eligible",es:"FMLA si cumples los requisitos",ht:"FMLA si w kalifye",fr:"FMLA si vous êtes admissible"}[lang],color:C.teal},
    {icon:"📊",value:"90",label:lang==="en"?"DAYS TO PLAN FOR":lang==="es"?"DÍAS PARA PLANIFICAR":lang==="ht"?"JOU POU PLANIFYE":"JOURS À PLANIFIER",color:C.green},
    {icon:"🗣️",value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES",color:C.blue},
  ];
  const genDiv=(_icon,title,text)=><Reading title={title} text={text}/>;
  const renderSection=()=>{
    switch(section){
      case 0: return <div className="space-y-4"><Reading text={g[0].text}/><SecCosts lang={lang} C={C}/></div>;
      case 1: return <SecLeave lang={lang} C={C}/>;
      case 2: return genDiv(g[2].icon,g[2].title,g[2].text);
      case 3: return <SecBudget lang={lang} C={C}/>;
      case 4: return <div className="max-w-prose space-y-4">{g[4].paragraphs.map(p=><p key={p}>{p}</p>)}<BenefitSources lang={lang}/></div>;
      case 5: return genDiv(g[5].icon,g[5].title,g[5].text);
      case 6: return genDiv(g[6].icon,g[6].title,g[6].text);
      case 7: return <Reading text={g[7].text}/>;
      default: return null;
    }
  };
  const chapter=<GuideReader key={section} guideId="partner-finance-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={"Baby Budget and Benefits Guide"} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
