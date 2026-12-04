import React, { useState, useEffect } from "react";
import {Disclosure, GuideReader, GuideText, Reading, Reflection, Standalone, palettes} from "./GuideReader";
import usePartnerGuideTheme from "../hooks/usePartnerGuideTheme";

const NAV={
  en:["What Baby Actually Costs","Parental Leave: Know Your Rights","The Money Conversation","Building Your 90-Day Budget","Insurance & Benefits","Financial Stress & Mental Health","Protecting Your Household","Moving Forward Financially"],
  es:["Lo Que el Bebé Realmente Cuesta","Licencia Parental: Conoce tus Derechos","La Conversación del Dinero","Presupuesto de 90 Días","Seguros y Beneficios","Estrés Financiero y Salud Mental","Proteger tu Hogar","Avanzar Financieramente"],
  ht:["Sa Bebe Reyèlman Koute","Konje Patènaj: Konnen Dwa Ou","Konvèsasyon Lajan","Konstriksyon Bidjè 90 Jou","Asirans ak Benefis","Estrès Finansyè ak Sante Mantal","Pwoteje Kay Ou","Avanse Finansyèlman"],
  fr:["Ce que Coûte Vraiment un Bébé","Congé Parental: Connaître Vos Droits","La Conversation Argent","Construire votre Budget de 90 Jours","Assurance et Avantages","Stress Financier et Santé Mentale","Protéger votre Foyer","Avancer Financièrement"],
};


const COSTS={
  en:{
    title:"What Baby Actually Costs  -  Marketing vs Reality",
    intro:"The baby industry is a multi-billion dollar business designed to make new parents feel like they need everything. You do not. Here is what you actually need, what is optional, and what is a waste of money.",
    essential:[
      {item:"Safe sleep surface",cost:"$0-250",note:"Choose a firm, flat sleep surface designed for infants. If cost is a concern, ask the care team about local options; availability varies."},
      {item:"Car seat (infant or convertible)",cost:"$80-300",note:"Required by law to leave the hospital. Do not buy used. Install it before the due date and have it inspected at a fire station."},
      {item:"Diapers and wipes",cost:"$80-100/month",note:"Budget this as a recurring monthly expense for 2-3 years. Store brand diapers work. Buy in bulk. Most families use 8-12 diapers per day in the newborn period."},
      {item:"Feeding supplies",cost:"$0-300",note:"If breastfeeding: a breast pump (often covered by insurance), nursing pads, nipple cream. If formula: $150-250 per month. If bottle feeding: bottles and a drying rack."},
      {item:"Clothing",cost:"$0-100",note:"Babies grow extremely fast. Buy minimum. Accept all hand-me-downs. Newborn size is often skipped entirely. Size 0-3 months fits most newborns for 1-2 months."},
      {item:"Pediatric care",cost:"Varies",note:"Ask the plan what well-baby visits cost. CHIP may cover an uninsured child whose family income exceeds the Medicaid limit; your state checks household size, income and other eligibility rules."},
    ],
    skip:[
      "Wipe warmer  -  unnecessary and one more thing to fail at 3 AM",
      "Diaper Genie  -  a regular trash can with a lid works fine",
      "Fancy baby monitor with 10 features  -  basic audio monitor is sufficient",
      "Coordinated nursery furniture sets  -  baby does not care",
      "Baby shoes before walking  -  purely decorative",
      "Dedicated changing table  -  a mat on any flat surface works",
    ],
    first_year:"The average first-year cost of a baby in the United States ranges from $12,000 to $21,000 including childcare. Childcare is typically the largest expense  -  $1,000 to $3,000 per month in most urban areas. Research this before the baby arrives.",
    discussion:"Have you sat down and run the actual numbers? What is your plan for childcare? What expenses are you most worried about?",
  },
  es:{
    title:"Lo Que el Bebé Realmente Cuesta  -  Marketing vs Realidad",
    intro:"La industria del bebé está diseñada para hacer que los nuevos padres sientan que necesitan todo. No es así. Aquí está lo que realmente necesitas, lo que es opcional y lo que es un desperdicio de dinero.",
    essential:[
      {item:"Superficie de sueño segura",cost:"$0-250",note:"Elige una superficie firme y plana diseñada para bebés. Si el costo es un problema, pregunta al equipo de salud por las opciones locales; la disponibilidad varía."},
      {item:"Silla de auto (infantil o convertible)",cost:"$80-300",note:"Requerida por ley para salir del hospital. No compres usada. Instálala antes de la fecha de parto."},
      {item:"Pañales y toallitas",cost:"$80-100/mes",note:"Presupuesta esto como gasto mensual recurrente por 2-3 años. Los pañales de marca propia funcionan."},
      {item:"Suministros de alimentación",cost:"$0-300",note:"Si amamanta: extractor (a menudo cubierto por seguro). Si fórmula: $150-250 por mes."},
      {item:"Ropa",cost:"$0-100",note:"Los bebés crecen muy rápido. Compra lo mínimo. Acepta toda la ropa de segunda mano."},
      {item:"Atención pediátrica",cost:"Varía",note:"Pregunta al plan cuánto cuestan las visitas de control. CHIP puede cubrir a un menor sin seguro si los ingresos familiares superan el límite de Medicaid; el estado comprueba el tamaño del hogar, los ingresos y otros requisitos."},
    ],
    skip:[
      "Calentador de toallitas  -  innecesario",
      "Cubos de pañales especiales  -  un basurero normal con tapa funciona bien",
      "Monitor de bebé con 10 funciones  -  un monitor de audio básico es suficiente",
      "Conjuntos de muebles de guardería coordinados  -  al bebé no le importa",
      "Zapatos de bebé antes de caminar  -  puramente decorativos",
    ],
    first_year:"El costo promedio del primer año de un bebé en EE.UU. varía de $12,000 a $21,000 incluyendo el cuidado infantil. El cuidado infantil es típicamente el gasto mayor  -  $1,000 a $3,000 por mes en la mayoría de las áreas urbanas.",
    discussion:"¿Te has sentado a calcular los números reales? ¿Cuál es tu plan para el cuidado infantil? ¿Cuáles gastos te preocupan más?",
  },
  ht:{
    title:"Sa Bebe Reyèlman Koute  -  Maketing vs Reyalite",
    intro:"Endistri bebe a se yon biznis ki fèt pou fè nouvo paran santi yo bezwen tout bagay. Ou pa bezwen. Sa a se sa ou reyèlman bezwen, sa ki opsyonèl, ak sa ki se gaspiyaj lajan.",
    essential:[
      {item:"Sifas dòmi san danje",cost:"$0-250",note:"Chwazi yon sifas ki fèm, plat, epi ki fèt pou tibebe dòmi. Si pri a se yon pwoblèm, mande ekip swen an ki opsyon ki genyen nan zòn nan; disponiblite a varye."},
      {item:"Chèz machin (tibebe oswa konvètibl)",cost:"$80-300",note:"Egzije pa lalwa pou kite lopital. Pa achte itilize. Enstale li anvan dat akouchman."},
      {item:"Kouchèt ak sèvyèt",cost:"$80-100/mwa",note:"Bidjete sa kòm depans mansyèl rekiran pou 2-3 an. Kouchèt mak magazen travay. Achte an vrac."},
      {item:"Fournitir manje",cost:"$0-300",note:"Si bay tete: yon ponp lèt (souvan kouvri pa asirans). Si fòmil: $150-250 pa mwa."},
      {item:"Rad",cost:"$0-100",note:"Tibebe yo grandi trè vit. Achte minimòm. Aksepte tout rad second-men."},
      {item:"Swen pedyatrik",cost:"Varye",note:"Mande plan an ki pri vizit regilye tibebe a. CHIP ka kouvri yon timoun san asirans si revni fanmi an depase limit Medicaid. Eta a verifye kantite moun nan kay la, revni ak lòt kondisyon."},
    ],
    skip:[
      "Chofè twal bebe  -  pa nesesè",
      "Boubèl espesyal pou kouchèt  -  yon boubèl nòmal ak kouvèkl travay byen",
      "Monitè bebe ak 10 fonksyon  -  yon monitè odyo debaz ase",
      "Sèt mèb pou chanm bebe  -  bebe pa pran swen",
      "Soulye bebe anvan mache  -  dekoratif sèlman",
    ],
    first_year:"Pri mwayen premye ane yon bebe nan Etazini varye soti $12,000 a $21,000 enkli gadri. Gadri tipikman pi gwo depans la  -  $1,000 a $3,000 pa mwa nan pifò zòn iben.",
    discussion:"Eske ou chita ak kalkile nimewo reyèl yo? Ki plan ou pou gadri? Ki depans ou pi enkyete sou yo?",
  },
  fr:{
    title:"Ce que Coûte Vraiment un Bébé  -  Marketing vs Réalité",
    intro:"L'industrie du bébé est conçue pour faire croire aux nouveaux parents qu'ils ont besoin de tout. Ce n'est pas le cas. Voici ce dont vous avez réellement besoin, ce qui est optionnel et ce qui est un gaspillage d'argent.",
    essential:[
      {item:"Surface de sommeil sécuritaire",cost:"0-250$",note:"Choisissez une surface de sommeil ferme et plane conçue pour les nourrissons. Si le coût pose problème, demandez à l’équipe soignante quelles solutions existent localement ; leur disponibilité varie."},
      {item:"Siège auto (nourrisson ou évolutif)",cost:"80-300$",note:"Obligatoire par la loi pour quitter l'hôpital. N'achetez pas d'occasion. Installez-le avant la date d'accouchement."},
      {item:"Couches et lingettes",cost:"80-100$/mois",note:"Budgétez cela comme dépense mensuelle récurrente pendant 2-3 ans. Les couches de marque maison fonctionnent."},
      {item:"Fournitures d'alimentation",cost:"0-300$",note:"Si allaitement: un tire-lait (souvent couvert par l'assurance). Si préparation: 150-250$ par mois."},
      {item:"Vêtements",cost:"0-100$",note:"Les bébés grandissent très vite. Achetez le minimum. Acceptez tous les vêtements de seconde main."},
      {item:"Soins pédiatriques",cost:"Variable",note:"Demandez à l’assureur combien coûtent les visites de suivi du bébé. CHIP peut couvrir un enfant non assuré si le revenu familial dépasse le plafond de Medicaid ; l’État vérifie la taille du foyer, les revenus et les autres conditions."},
    ],
    skip:[
      "Chauffe-lingettes  -  inutile",
      "Poubelle à couches spéciale  -  une poubelle ordinaire avec couvercle fonctionne bien",
      "Moniteur bébé avec 10 fonctions  -  un moniteur audio de base est suffisant",
      "Ensembles de meubles de chambre coordonnés  -  le bébé s'en moque",
      "Chaussures de bébé avant de marcher  -  purement décoratives",
    ],
    first_year:"Le coût moyen de la première année d'un bébé aux États-Unis varie de 12 000 à 21 000 $ incluant la garde. La garde est généralement la dépense la plus importante  -  1 000 à 3 000 $ par mois dans la plupart des zones urbaines.",
    discussion:"Vous êtes-vous assis pour calculer les vrais chiffres? Quel est votre plan pour la garde? Quelles dépenses vous inquiètent le plus?",
  },
};

const LEAVE={
  en:{
    title:"Parental Leave: Know Your Rights Before You Need Them",
    intro:"Parental leave in the United States is among the least generous in the developed world. Understanding what you are entitled to  -  and what you might negotiate  -  before the birth gives you time to plan.",
    federal:"Either parent may qualify for up to 12 workweeks of unpaid, job-protected FMLA leave in a 12-month period, including bonding during the first year after birth. Covered employers include public agencies, elementary and secondary schools, and private employers with at least 50 employees in 20 workweeks this or last calendar year. Generally, you must have worked for the employer for at least 12 months, worked at least 1,250 hours in the 12 months before leave, and work at a site where the employer has at least 50 employees within 75 miles. Ask HR how the rules apply to you.",
    state_note:"Some states offer paid family leave. Check your state agency’s rules for eligibility, pay and how to apply; state benefits and federal job protection are separate.",
    employer_note:"Some employers offer paid parental leave beyond legal requirements. Review your employee handbook or ask HR specifically. Do this during pregnancy, not after.",
    steps:[
      "Locate your employee handbook and read the parental leave policy completely",
      "Ask HR about forms. For foreseeable FMLA leave, give at least 30 days’ notice when possible; otherwise notify the employer as soon as practicable.",
      "Ask specifically: Is leave paid, unpaid, or partial? How many weeks? Do I need to use PTO first?",
      "If your partner's employer offers leave, understand their policy too",
      "If you are self-employed or freelance: plan 4-8 weeks of reduced income into your budget",
      "Do not assume your manager knows the policy  -  go to HR directly",
    ],
    negotiation:"If your employer offers less leave than you need, consider negotiating additional unpaid time, remote work flexibility, or a phased return to work. Many employers are willing to accommodate new parents informally. Ask before the birth.",
    discussion:"Have you read your parental leave policy? Do you know how many weeks you are entitled to and whether they are paid? Have you talked to HR yet?",
  },
  es:{
    title:"Licencia Parental: Conoce tus Derechos Antes de Necesitarlos",
    intro:"La licencia parental en los Estados Unidos es una de las menos generosas del mundo desarrollado. Comprender a qué tienes derecho  -  y qué podrías negociar  -  antes del nacimiento te da tiempo para planificar.",
    federal:"Cualquiera de los padres puede reunir los requisitos para hasta 12 semanas laborales de licencia sin sueldo con protección del empleo en un período de 12 meses, incluso para cuidar al bebé durante su primer año. La FMLA abarca organismos públicos, escuelas primarias y secundarias y empleadores privados con al menos 50 empleados durante 20 semanas laborales del año calendario actual o anterior. Por lo general, debes llevar al menos 12 meses con ese empleador, haber trabajado al menos 1.250 horas en los 12 meses anteriores a la licencia y trabajar en un centro con al menos 50 empleados del mismo empleador en un radio de 75 millas. Consulta tu caso con recursos humanos.",
    state_note:"Algunos estados ofrecen licencia familiar remunerada. Consulta con la agencia estatal quién puede solicitarla, cuánto paga y cómo se solicita. La prestación estatal y la protección federal del empleo son distintas.",
    employer_note:"Algunos empleadores ofrecen licencia parental pagada más allá de los requisitos legales. Revisa tu manual del empleado o pregunta a RRHH específicamente.",
    steps:[
      "Localiza tu manual del empleado y lee la política de licencia parental completamente",
      "Pregunta a recursos humanos qué formularios necesitas. Si la licencia FMLA es previsible, avisa con al menos 30 días de anticipación cuando sea posible; de lo contrario, avisa lo antes posible.",
      "Pregunta específicamente: ¿La licencia es pagada, no pagada o parcial? ¿Cuántas semanas?",
      "Si el empleador de tu pareja ofrece licencia, comprende también su política",
      "Si eres autónomo: planifica 4-8 semanas de ingresos reducidos en tu presupuesto",
    ],
    negotiation:"Si tu empleador ofrece menos licencia de lo que necesitas, considera negociar tiempo no remunerado adicional, flexibilidad de trabajo remoto o un regreso gradual al trabajo.",
    discussion:"¿Has leído tu política de licencia parental? ¿Sabes cuántas semanas tienes derecho y si son pagadas? ¿Ya hablaste con RRHH?",
  },
  ht:{
    title:"Konje Patènaj: Konnen Dwa Ou Anvan Ou Bezwen Yo",
    intro:"Konje patènaj nan Etazini se youn nan ki mwens jenerè nan mond devlope a. Konprann kisa ou gen dwa - epi kisa ou ka negosye - anvan nesans ba ou tan pou planifye.",
    federal:"Chak paran ka kalifye pou jiska 12 semèn travay konje san salè anba FMLA, san li pa pèdi travay li, nan yon peryòd 12 mwa. Sa ka sèvi pou pase tan ak tibebe a nan premye ane apre nesans. Lwa a kouvri ajans piblik, lekòl primè ak segondè, ak anplwayè prive ki gen omwen 50 anplwaye pandan 20 semèn travay nan ane sivil sa a oswa ane anvan an. An jeneral, fòk ou gen omwen 12 mwa ap travay pou anplwayè a, ou te travay omwen 1 250 èdtan nan 12 mwa anvan konje a, epi gen omwen 50 anplwaye menm anplwayè a nan yon distans 75 mil ak kote w travay la. Mande sèvis pèsonèl la ki règ ki aplike pou ou.",
    state_note:"Gen eta ki ofri konje familyal peye. Mande ajans eta w la kiyès ki kalifye, konbyen yo peye ak kijan pou w fè demann lan. Èd eta a ak pwoteksyon djòb anba lwa federal la se de bagay diferan.",
    employer_note:"Kèk anplwayè ofri konje patènaj peye pi lwen pase egzijans legal. Revize manyèl anplwaye ou oswa mande RH espesyalman.",
    steps:[
      "Jwenn manyèl anplwaye ou epi li politik konje patènaj la nèt",
      "Mande sèvis pèsonèl la ki fòm pou ranpli. Si w konnen w ap bezwen konje FMLA, avèti anplwayè a omwen 30 jou davans lè sa posib. Sinon, fè l konnen pi vit ou kapab.",
      "Mande espesyalman: Konje a peye, san peye, oswa pasyèl? Konbyen semèn?",
      "Si anplwayè patnè ou ofri konje, konprann politik li tou",
      "Si ou travay pou pwòp tèt ou: planifye 4-8 semèn revni diminye nan bidjè ou",
    ],
    negotiation:"Si anplwayè ou ofri mwens konje pase ou bezwen, konsidere negosye tan san peye siplemantè, fleksibilite travay adistans, oswa yon retounen gradyèl nan travay.",
    discussion:"Eske ou te li politik konje patènaj ou? Eske ou konnen konbyen semèn ou gen dwa ak si yo peye? Eske ou te pale ak RH deja?",
  },
  fr:{
    title:"Congé Parental: Connaître Vos Droits Avant d'en Avoir Besoin",
    intro:"Le congé parental aux États-Unis est parmi les moins généreux du monde développé. Comprendre ce à quoi vous avez droit  -  et ce que vous pourriez négocier  -  avant la naissance vous donne le temps de planifier.",
    federal:"Chaque parent peut avoir droit à un maximum de 12 semaines de travail de congé non rémunéré avec protection de l’emploi sur 12 mois, notamment pour s’occuper du bébé durant sa première année. La FMLA couvre les organismes publics, les écoles primaires et secondaires et les employeurs privés comptant au moins 50 salariés pendant 20 semaines de travail de l’année civile en cours ou précédente. En règle générale, il faut avoir travaillé au moins 12 mois pour cet employeur, avoir effectué au moins 1 250 heures dans les 12 mois précédant le congé et travailler sur un site autour duquel l’employeur compte au moins 50 salariés dans un rayon de 75 miles. Demandez aux ressources humaines quelles règles s’appliquent à vous.",
    state_note:"Certains États proposent un congé familial rémunéré. Renseignez-vous auprès de l’agence de votre État sur les conditions, le montant et la demande. L’indemnité de l’État et la protection fédérale de l’emploi sont distinctes.",
    employer_note:"Certains employeurs offrent des congés parentaux payés au-delà des exigences légales. Consultez votre manuel de l'employé ou demandez spécifiquement aux RH.",
    steps:[
      "Localisez votre manuel de l'employé et lisez complètement la politique de congé parental",
      "Demandez aux ressources humaines quels formulaires remplir. Pour un congé FMLA prévisible, prévenez l’employeur au moins 30 jours à l’avance si possible ; sinon, informez-le dès que possible.",
      "Demandez spécifiquement: Le congé est-il payé, non payé ou partiel? Combien de semaines?",
      "Si l'employeur de votre partenaire offre un congé, comprenez également sa politique",
      "Si vous êtes indépendant: planifiez 4-8 semaines de revenus réduits dans votre budget",
    ],
    negotiation:"Si votre employeur offre moins de congé que nécessaire, envisagez de négocier du temps non payé supplémentaire, de la flexibilité de travail à distance ou un retour progressif au travail.",
    discussion:"Avez-vous lu votre politique de congé parental? Savez-vous à combien de semaines vous avez droit et si elles sont payées? Avez-vous déjà parlé aux RH?",
  },
};

const BUDGET={
  en:{
    title:"The 90-Day Postpartum Budget",
    intro:"The first 90 days after birth are the most financially disruptive. Income may drop due to leave. Expenses surge. This is the window to plan specifically.",
    categories:[
      {cat:"Income",items:["Calculate your take-home pay during leave (0%, 60%, or 100% depending on your leave policy)","Factor in your partner's leave income","Identify any government benefits you may qualify for: SNAP, WIC, Medicaid, CHIP","Note any savings you plan to draw down"]},
      {cat:"Fixed Expenses",items:["Rent or mortgage","Car payment and insurance","Health coverage: ask the plan how and when to enroll the baby","Utilities","Debt payments"]},
      {cat:"New Baby Expenses",items:["Diapers and wipes: $80-100/month","Formula if not breastfeeding: $150-250/month","Pediatric visits and copays","Any medications or supplements","Childcare if returning to work"]},
      {cat:"Recovery Expenses",items:["Postpartum supplies (pads, sitz bath, witch hazel, stool softeners)","Lactation consultant if needed ($100-300 per session, often covered by insurance)","Mental health support if needed","Food delivery or meal prep  -  this is not a luxury, it is injury recovery logistics"]},
    ],
    rule:"Build a financial cushion of 1-2 months of expenses before the birth if at all possible. Financial stress is one of the top predictors of postpartum depression in both partners. Money problems that feel unmanageable in the fourth trimester often feel different once both partners are sleeping more.",
    discussion:"Have you built a 90-day postpartum budget? What is the biggest financial gap you need to close before the birth? What resources have you not fully explored?",
  },
  es:{
    title:"El Presupuesto de 90 Días Postparto",
    intro:"Los primeros 90 días después del parto son los más financieramente disruptivos. Los ingresos pueden caer. Los gastos aumentan. Esta es la ventana para planificar específicamente.",
    categories:[
      {cat:"Ingresos",items:["Calcula tu pago neto durante la licencia","Considera los ingresos de licencia de tu pareja","Comprueba si reúnes los requisitos para: SNAP, WIC, Medicaid, CHIP"]},
      {cat:"Gastos Fijos",items:["Alquiler o hipoteca","Pago de auto y seguro","Seguro de salud: pregunta al plan cómo y cuándo inscribir al bebé","Servicios públicos","Pagos de deudas"]},
      {cat:"Gastos del Nuevo Bebé",items:["Pañales y toallitas: $80-100/mes","Fórmula si no amamanta: $150-250/mes","Visitas pediátricas y copagos","Cuidado infantil si regresa al trabajo"]},
      {cat:"Gastos de Recuperación",items:["Suministros postparto","Consultora de lactancia si es necesario","Apoyo de salud mental si es necesario","Entrega de comida o preparación de comidas  -  esto no es un lujo"]},
    ],
    rule:"Construye un colchón financiero de 1-2 meses de gastos antes del parto si es posible. El estrés financiero es uno de los principales predictores de depresión postparto en ambas parejas.",
    discussion:"¿Has construido un presupuesto postparto de 90 días? ¿Cuál es la mayor brecha financiera que necesitas cerrar antes del nacimiento?",
  },
  ht:{
    title:"Bidjè 90 Jou Apre Akouchman",
    intro:"Premye 90 jou apre akouchman yo se ki plis disrupsyon finansyè. Revni ka bese. Depans ogmante. Sa a se fenèt pou planifye espesyalman.",
    categories:[
      {cat:"Revni",items:["Kalkile peman lakay ou pandan konje","Konsidere revni konje patnè ou","Idantifye nenpòt benefis gouvènman ou ka kalifye pou: SNAP, WIC, Medicaid, CHIP"]},
      {cat:"Depans Fiks",items:["Lwaye oswa ipotèk","Peman machin ak asirans","Asirans sante: mande plan an kijan ak kilè pou enskri tibebe a","Sèvis piblik","Peman dèt"]},
      {cat:"Nouvo Depans Bebe",items:["Kouchèt ak sèvyèt: $80-100/mwa","Fòmil si pa bay tete: $150-250/mwa","Vizit pedyatrik ak ko-peman","Gadri si tounen nan travay"]},
      {cat:"Depans Rekiperasyon",items:["Fournitir apre akouchman","Konsiltasyon alètman si nesesè","Sipò sante mantal si nesesè","Livrezon manje oswa prepare manje  -  sa a pa yon lukse"]},
    ],
    rule:"Konstwi yon kousen finansyè 1-2 mwa depans anvan akouchman si posib ditou. Estrès finansyè se youn nan pi gwo predikatè depresyon apre akouchman nan de patnè yo.",
    discussion:"Eske ou te konstwi yon bidjè apre akouchman 90 jou? Ki pi gwo twou finansyè ou bezwen fèmen anvan nesans?",
  },
  fr:{
    title:"Le Budget Post-partum de 90 Jours",
    intro:"Les 90 premiers jours après la naissance sont les plus perturbateurs financièrement. Les revenus peuvent chuter. Les dépenses augmentent. C'est la fenêtre pour planifier spécifiquement.",
    categories:[
      {cat:"Revenus",items:["Calculez votre salaire net pendant le congé","Tenez compte des revenus de congé de votre partenaire","Identifiez les aides auxquelles vous pourriez avoir droit : SNAP, WIC, Medicaid et CHIP"]},
      {cat:"Dépenses Fixes",items:["Loyer ou hypothèque","Paiement de voiture et assurance","Assurance maladie : demandez à l’assureur comment et quand inscrire le bébé","Factures","Remboursements de dettes"]},
      {cat:"Nouvelles Dépenses Bébé",items:["Couches et lingettes: 80-100$/mois","Préparation si non allaitement: 150-250$/mois","Visites pédiatriques et quotes-parts","Garde si retour au travail"]},
      {cat:"Dépenses de Récupération",items:["Fournitures post-partum","Consultante en lactation si nécessaire","Soutien en santé mentale si nécessaire","Livraison de repas  -  ce n'est pas un luxe, c'est de la logistique de récupération"]},
    ],
    rule:"Constituez un coussin financier de 1-2 mois de dépenses avant la naissance si possible. Le stress financier est l'un des principaux prédicteurs de dépression post-partum chez les deux partenaires.",
    discussion:"Avez-vous établi un budget post-partum de 90 jours? Quel est le plus grand écart financier que vous devez combler avant la naissance?",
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
    <div style={{display:"flex",gap:8,marginBottom:18}}>
      {[{v:"need",l:lang==="en"?"What You Need":lang==="es"?"Lo Que Necesitas":lang==="ht"?"Sa Ou Bezwen":"Ce Dont Vous Avez Besoin",c:C.green},
        {v:"skip",l:lang==="en"?"What to Skip":lang==="es"?"Lo Que Omitir":lang==="ht"?"Sa Pou Pase":"Ce qu'il Faut Ignorer",c:C.orange}].map(o=>(
        <button type="button" aria-pressed={tab===o.v} key={o.v} onClick={()=>setTab(o.v)} style={{background:tab===o.v?o.c+"20":C.inputBg,border:"1px solid "+(tab===o.v?o.c:C.border),borderRadius:20,padding:"6px 18px",fontSize:16,fontFamily:"inherit",color:tab===o.v?o.c:C.muted,cursor:"pointer"}}><GuideText>{o.l}</GuideText></button>
      ))}

    </div>
    {tab==="need"&&d.essential.map((item,i)=><div key={i} style={{background:C.card,border:"1px solid "+C.green+"20",borderRadius:12,padding:"12px 16px",marginBottom:9}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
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
    0:{icon:"💰",text:"Most couples do not talk about money until it becomes a crisis. The birth of a child is the single largest financial event most families experience in a decade  -  not because babies are expensive (they can be surprisingly affordable), but because it coincides with income disruption, unexpected costs, and the highest stress period in the relationship. This guide helps you have the conversation before it becomes a conflict."},
    2:{icon:"💬",title:"The Money Conversation",text:"The money conversation that matters most is not about how much you earn. It is about values, expectations, and division of financial labor. Who pays which bills? Who tracks the budget? What happens if one of you stops working? How do you make financial decisions together? Couples who have explicit conversations about money before the baby arrives are better equipped to handle the financial stress that comes after. The goal is not agreement on every detail. The goal is no surprises."},
    4:{icon:"🛡️",title:"Insurance and Benefits You May Be Missing",paragraphs:["After birth, an eligible family generally has 60 days to enroll through the Health Insurance Marketplace. For an employer group plan that covers dependents, eligible families have at least 30 days to request enrollment. Ask the plan directly about its deadline and how to add the baby.","Medicaid and CHIP accept applications year-round. Eligibility depends on state rules, household size, income and other requirements. CHIP may cover eligible uninsured children whose family income is too high for Medicaid. For food support, ask your state about SNAP. WIC serves eligible people during pregnancy, after birth (up to six months if not breastfeeding, or through the baby’s first birthday if breastfeeding), and children under five. A WIC office checks residence, income eligibility and nutrition risk.","Ask your insurer which lactation and mental health services are covered and which providers are in network. If offered at work, ask how a dependent care FSA works and what life or disability insurance would cover before deciding."]},
    5:{icon:"🧠",title:"Financial Stress and Mental Health",text:"Financial stress is one of the strongest predictors of postpartum depression and relationship conflict. When money feels unmanageable, everything else feels harder too. If you are in financial difficulty, the most important thing is to name it honestly with your partner and make a specific plan  -  not to avoid the conversation. A plan, even an imperfect one, reduces anxiety more than avoidance. Free financial counseling is available through many community organizations, credit unions, and nonprofits. You do not have to figure this out alone."},
    6:{icon:"🏠",title:"Protecting Your Household",text:"Review your will and beneficiaries. If you do not have a will, get a basic one before the birth  -  many states have free or low-cost resources. Update the beneficiary on your retirement accounts, life insurance, and any financial accounts. Create a shared document with passwords, account information, and emergency contacts. This is not morbid. It is responsible. The person who handles the family finances should not be the only one who knows how everything works."},
    7:{icon:"🌅",title:"Moving Forward Financially",text:"Financial preparation for parenthood is not about having everything figured out. It is about reducing uncertainty enough that money is not the thing that breaks you in the hardest months. Know your leave. Know your budget. Know your insurance. Know what you need versus what you think you need. The families who navigate the financial transition best are not the wealthiest ones. They are the ones who communicated honestly, planned specifically, and gave each other grace when the plan did not survive contact with reality."},
  },
  es:{
    0:{icon:"💰",text:"La mayoría de las parejas no hablan de dinero hasta que se convierte en una crisis. El nacimiento de un niño es el evento financiero más grande que la mayoría de las familias experimentan en una década. Esta guía te ayuda a tener la conversación antes de que se convierta en un conflicto."},
    2:{icon:"💬",title:"La Conversación del Dinero",text:"La conversación más importante no se trata de cuánto ganas. Se trata de valores, expectativas y división del trabajo financiero. Las parejas que tienen conversaciones explícitas sobre el dinero antes de que llegue el bebé están mejor equipadas para manejar el estrés financiero posterior."},
    4:{icon:"🛡️",title:"Seguros y Beneficios que Puedes Estar Perdiendo",paragraphs:["Después del nacimiento, una familia que reúne los requisitos suele tener 60 días para inscribirse en el Mercado de Seguros Médicos. Si el plan colectivo del empleador cubre dependientes, las familias que reúnen los requisitos disponen de al menos 30 días para solicitar la inscripción. Pregunta al plan cuál es su plazo y cómo añadir al bebé.","Se puede solicitar Medicaid o CHIP todo el año. La elegibilidad depende de las reglas del estado, el tamaño del hogar, los ingresos y otros requisitos. CHIP puede cubrir a menores sin seguro que reúnen los requisitos y cuyos ingresos familiares superan el límite de Medicaid. Para ayuda con alimentos, pregunta al estado por SNAP. WIC atiende a personas que reúnen los requisitos durante el embarazo y después del parto (hasta seis meses si no amamantan, o hasta que el bebé cumpla un año si amamantan), y a menores de cinco años. La oficina de WIC comprueba la residencia, los requisitos de ingresos y el riesgo nutricional.","Pregunta al seguro qué servicios de lactancia y salud mental cubre y qué profesionales están en su red. Si tu empleador ofrece una cuenta FSA para el cuidado de dependientes o seguros de vida o incapacidad, pregunta cómo funcionan antes de decidir."]},
    5:{icon:"🧠",title:"Estrés Financiero y Salud Mental",text:"El estrés financiero es uno de los predictores más fuertes de la depresión postparto y el conflicto de pareja. Si estás en dificultades financieras, lo más importante es nombrarlo honestamente con tu pareja y hacer un plan específico. La asesoría financiera gratuita está disponible a través de muchas organizaciones comunitarias."},
    6:{icon:"🏠",title:"Proteger tu Hogar",text:"Revisa tu testamento y beneficiarios. Si no tienes testamento, consigue uno básico antes del nacimiento. Actualiza el beneficiario en tus cuentas de jubilación y seguros de vida. Crea un documento compartido con contraseñas e información de cuentas."},
    7:{icon:"🌅",title:"Avanzar Financieramente",text:"La preparación financiera para la paternidad no se trata de tenerlo todo resuelto. Se trata de reducir la incertidumbre lo suficiente para que el dinero no sea lo que te rompa en los meses más difíciles. Las familias que mejor navegan la transición financiera son las que comunicaron honestamente y planificaron específicamente."},
  },
  ht:{
    0:{icon:"💰",text:"Pifò koup pa pale sou lajan jiskaske li vin yon kriz. Nesans yon timoun se pi gwo evènman finansyè pifò fanmiy eksperyanse nan yon deseni. Gid sa a ede ou fè konvèsasyon an anvan li vin yon konfli."},
    2:{icon:"💬",title:"Konvèsasyon Lajan",text:"Konvèsasyon lajan ki pi enpòtan pa konsène konbyen ou touche. Se sou valè, atant, ak divize travay finansyè. Koup ki gen konvèsasyon esplis sou lajan anvan bebe a rive pi bon ekipe pou jere estrès finansyè ki vin apre."},
    4:{icon:"🛡️",title:"Asirans ak Benefis Ou Ka Rate",paragraphs:["Apre nesans, yon fanmi ki kalifye gen an jeneral 60 jou pou enskri sou Marketplace, mache asirans sante a. Pou yon plan asirans gwoup nan travay ki kouvri moun sou kont ou, fanmi ki kalifye yo gen omwen 30 jou pou mande enskripsyon. Mande plan an ki dat limit li epi kijan pou ajoute tibebe a.","Ou ka fè demann Medicaid oswa CHIP nenpòt lè nan ane a. Kalifikasyon depann de règ eta a, kantite moun nan kay la, revni ak lòt kondisyon. CHIP ka kouvri timoun san asirans ki kalifye lè revni fanmi an depase limit Medicaid. Pou èd ak manje, mande eta w sou SNAP. WIC sèvi moun ki kalifye pandan gwosès ak apre akouchman (jiska sis mwa si yo pa bay tete, oswa jiskaske tibebe a gen ennan si yo bay tete), epi timoun ki poko gen senkan. Biwo WIC la verifye kote ou rete, kondisyon sou revni ak risk ki gen rapò ak nitrisyon.","Mande asirè a ki sèvis pou bay tete ak pou sante mantal li kouvri, epi ki pwofesyonèl ki nan rezo li. Si travay ou ofri yon kont FSA pou swen moun sou kont ou, asirans lavi oswa asirans pou enkapasite travay, mande kijan yo fonksyone anvan ou deside."]},
    5:{icon:"🧠",title:"Estrès Finansyè ak Sante Mantal",text:"Estrès finansyè se youn nan pi fò predikatè depresyon apre akouchman ak konfli relasyon. Si ou nan difikilte finansyè, bagay ki pi enpòtan se nonmen li onètman ak patnè ou epi fè yon plan espesifik. Konsèy finansyè gratis disponib atravè anpil òganizasyon kominotè."},
    6:{icon:"🏠",title:"Pwoteje Kay Ou",text:"Revize testaman ou ak benefisyè. Si ou pa gen testaman, jwenn youn baz anvan nesans. Mete ajou benefisyè sou kont retrèt ou ak asirans lavi. Kreye yon dokiman pataje ak modpas ak enfòmasyon kont."},
    7:{icon:"🌅",title:"Avanse Finansyèlman",text:"Preparasyon finansyè pou patènaj pa konsène genyen tout bagay regle. Se konsène diminye ensètitid ase pou lajan pa la bagay ki kraze ou nan mwa ki pi difisil yo. Fanmiy ki pi byen navige tranzisyon finansyè a se pa ki pi rich yo. Se sa ki kominike onètman epi planifye espesyalman."},
  },
  fr:{
    0:{icon:"💰",text:"La plupart des couples ne parlent pas d'argent jusqu'à ce que ça devienne une crise. La naissance d'un enfant est le plus grand événement financier que la plupart des familles vivent en une décennie. Ce guide vous aide à avoir la conversation avant qu'elle ne devienne un conflit."},
    2:{icon:"💬",title:"La Conversation Argent",text:"La conversation la plus importante ne porte pas sur combien vous gagnez. Elle porte sur les valeurs, les attentes et la répartition des tâches financières. Les couples qui ont des conversations explicites sur l'argent avant l'arrivée du bébé sont mieux équipés pour gérer le stress financier qui suit."},
    4:{icon:"🛡️",title:"Assurance et Avantages que Vous Manquez Peut-être",paragraphs:["Après la naissance, une famille admissible dispose en général de 60 jours pour s’inscrire sur le marché de l’assurance santé (Marketplace). Si le régime collectif de l’employeur couvre les personnes à charge, les familles admissibles ont au moins 30 jours pour demander l’inscription. Demandez à l’assureur quel délai s’applique et comment ajouter le bébé.","Les demandes de Medicaid et de CHIP sont ouvertes toute l’année. L’admissibilité dépend des règles de l’État, de la taille du foyer, de ses revenus et d’autres conditions. CHIP peut couvrir des enfants non assurés admissibles dont le revenu familial dépasse le plafond de Medicaid. Pour une aide alimentaire, renseignez-vous auprès de l’État sur SNAP. WIC s’adresse aux personnes admissibles pendant la grossesse et après la naissance (jusqu’à six mois sans allaitement, ou jusqu’au premier anniversaire du bébé en cas d’allaitement), ainsi qu’aux enfants de moins de cinq ans. Le bureau WIC vérifie la résidence, les conditions de revenus et le risque nutritionnel.","Demandez à l’assureur quels services d’allaitement et de santé mentale sont couverts et quels professionnels font partie du réseau. Si votre employeur propose un compte FSA pour la garde des personnes à charge, une assurance vie ou invalidité, renseignez-vous sur leur fonctionnement avant de décider."]},
    5:{icon:"🧠",title:"Stress Financier et Santé Mentale",text:"Le stress financier est l'un des prédicteurs les plus forts de la dépression post-partum et du conflit conjugal. Si vous êtes en difficulté financière, la chose la plus importante est de le nommer honnêtement avec votre partenaire et de faire un plan spécifique. Des conseils financiers gratuits sont disponibles."},
    6:{icon:"🏠",title:"Protéger votre Foyer",text:"Vérifiez votre testament et vos bénéficiaires. Si vous n'avez pas de testament, obtenez-en un basique avant la naissance. Mettez à jour le bénéficiaire de vos comptes de retraite et assurances-vie. Créez un document partagé avec mots de passe et informations de compte."},
    7:{icon:"🌅",title:"Avancer Financièrement",text:"La préparation financière à la parentalité ne consiste pas à tout avoir résolu. Il s'agit de réduire suffisamment l'incertitude pour que l'argent ne soit pas ce qui vous brise dans les mois les plus difficiles. Les familles qui naviguent le mieux la transition financière sont celles qui ont communiqué honnêtement et planifié spécifiquement."},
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
    {icon:"💰",value:"$21K",label:lang==="en"?"AVG FIRST-YEAR COST":lang==="es"?"COSTO PROMEDIO AÑO 1":lang==="ht"?"KOU MWAYEN PREMYE ANE":"COÛT MOYEN LA PREMIÈRE ANNÉE",color:C.accent},
    {value: {en:"Up to 12 weeks",es:"Hasta 12 semanas",ht:"Jiska 12 semèn",fr:"Jusqu’à 12 semaines"}[lang],label:{en:"FMLA if eligible",es:"FMLA si cumples los requisitos",ht:"FMLA si w kalifye",fr:"FMLA si vous êtes admissible"}[lang],color:C.teal},
    {icon:"📊",value:"90",label:lang==="en"?"DAYS TO PLAN FOR":lang==="es"?"DÍAS PARA PLANIFICAR":lang==="ht"?"JOU POU PLANIFYE":"JOURS À PLANIFIER",color:C.green},
    {icon:"🗣️",value:"4",label:lang==="en"?"LANGUAGES":lang==="es"?"IDIOMAS":lang==="ht"?"LANG":"LANGUES",color:C.blue},
  ];
  const genDiv=(_icon,title,text)=><Reading title={title} text={text}/>;
  const renderSection=()=>{
    switch(section){
      case 0: return genDiv(g[0].icon,null,g[0].text);
      case 1: return <SecLeave lang={lang} C={C}/>;
      case 2: return genDiv(g[2].icon,g[2].title,g[2].text);
      case 3: return <SecBudget lang={lang} C={C}/>;
      case 4: return <div className="max-w-prose space-y-4">{g[4].paragraphs.map(p=><p key={p}>{p}</p>)}<BenefitSources lang={lang}/></div>;
      case 5: return genDiv(g[5].icon,g[5].title,g[5].text);
      case 6: return genDiv(g[6].icon,g[6].title,g[6].text);
      case 7: return <SecCosts lang={lang} C={C}/>;
      default: return null;
    }
  };
  const chapter=<GuideReader key={section} guideId="partner-finance-guide" section={section} lang={lang} labels={navLabels} dark={dark} kpis={kpis}>{renderSection()}</GuideReader>;
  if (embedded) return chapter;
  return <Standalone title={"Baby Budget and Benefits Guide"} section={section} labels={navLabels} lang={lang} dark={dark} toggle={()=>setDark(!dark)} changeLanguage={changeLanguage} setSection={setSection}>{chapter}</Standalone>;
}
