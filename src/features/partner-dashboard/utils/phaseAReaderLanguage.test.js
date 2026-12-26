import test from "node:test";
import assert from "node:assert/strict";
import { createServer as http } from "node:http";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Check the meaning of the restored prompts, not just the number of questions.
const copy = {
  en: {
    storage: ["After each use", "air-dry", "daily sanitizing", "under 2 months", "prematurely", "weakened immune", "freshly expressed", "4 hours", "4 days", "6 months", "12 months", "thawed milk", "leftovers"],
    feeding: ["without pressure", "care team right away", "Breast milk, formula or both"],
    visits: ["Ask when she wants visitors", "Choose a coordinator"],
    meals: "Who can coordinate the meal train?",
    checklist: ["meals and on which days", "on call for specific tasks", "first appointment", "lactation consultant", "meal train", "your family", "her family", "both of your phones", "after-hours", "support person of your own"],
    listen: ["How are you actually doing?", "listen to the answer", "back to yourself", "trying to fix"],
    touch: ["pulls away", "stop touching her right away"],
    pressure: ["More pressure or less?", "Higher or lower?"],
    plans: ["only if the team says there is time", "never delay urgent care", "support her decision"],
    words: "these phrases can hurt",
  },
  es: {
    storage: ["Después de cada uso", "al aire", "desinfectarlas a diario", "menos de 2 meses", "prematuro", "defensas bajas", "recién extraída", "4 horas", "4 días", "6 meses", "12 meses", "descongelada", "sobra de una toma"],
    feeding: ["sin presionarla", "de inmediato", "Leche materna, fórmula o ambas"],
    visits: ["cuándo quiere recibir visitas", "Elijan quién coordina"],
    meals: "¿Quién puede coordinar los turnos",
    checklist: ["comida y qué días", "estar disponible", "tareas concretas", "primera cita", "especialista en lactancia", "turnos", "tu familia", "familia de ella", "ambos teléfonos", "fuera del horario", "apoyo para ti"],
    listen: ["¿Cómo estás de verdad?", "Escucha la respuesta", "hablar de ti", "resolverlo todo"],
    touch: ["se aparta", "deja de tocarla de inmediato"],
    pressure: ["¿Más presión o menos?", "¿Más arriba o más abajo?"],
    plans: ["solo si el equipo dice que hay tiempo", "nunca retrases la atención urgente", "apoya su decisión"],
    words: "estas frases pueden doler",
  },
  fr: {
    storage: ["Après chaque utilisation", "à l’air libre", "désinfecter chaque jour", "moins de 2 mois", "prématurément", "défenses immunitaires", "fraîchement tiré", "4 heures", "4 jours", "6 mois", "12 mois", "décongelé", "restes d’un biberon"],
    feeding: ["sans lui mettre de pression", "contactez immédiatement", "Lait maternel, lait infantile ou les deux"],
    visits: ["quand elle souhaite recevoir des visites", "Choisissez qui s’en charge"],
    meals: "Qui peut coordonner les livraisons de repas",
    checklist: ["repas et quels jours", "disponible sur demande", "tâches précises", "premier rendez-vous", "lactation", "calendrier des livraisons", "Votre famille", "La sienne", "deux téléphones", "en dehors des heures", "pour vous soutenir"],
    listen: ["Comment vas-tu vraiment ?", "écoutez sa réponse", "ramener la conversation à vous", "tout résoudre"],
    touch: ["elle s’écarte", "cessez immédiatement de la toucher"],
    pressure: ["plus ou moins de pression", "Plus haut ou plus bas"],
    plans: ["si l’équipe confirme que vous avez le temps", "ne retardez jamais les soins urgents", "soutenez sa décision"],
    words: "ces mots peuvent blesser",
  },
  ht: {
    storage: ["Apre chak itilizasyon", "nan lè", "dezenfekte yo chak jou", "poko gen 2 mwa", "anvan lè", "defans kò li fèb", "fèk soti nan tete", "4 èdtan", "4 jou", "6 mwa", "12 mwa", "dekonjle", "rete nan bibwon"],
    feeding: ["san w pa fè presyon", "tousuit", "Lèt tete, lèt fòmil oswa toude"],
    visits: ["ki lè li ta renmen resevwa vizit", "Chwazi moun k ap òganize"],
    meals: "Kiyès ki ka òganize orè",
    checklist: ["manje pou nou e ki jou", "rete disponib", "rele l vin fè", "premye randevou", "espesyalis nan bay tete", "òganize orè", "fanmi pa w", "fanmi pa l", "toude telefòn", "klinik la fèmen", "moun pou soutni w"],
    listen: ["Kòman w ye toutbon?", "koute repons lan", "pale de tèt ou", "rezoud tout bagay"],
    touch: ["rale kò l", "sispann manyen l tousuit"],
    pressure: ["pi fò oswa pi dousman?", "Pi wo oswa pi ba?"],
    plans: ["sèlman si ekip la di gen tan", "pa janm retade swen ijan", "soutni desizyon l"],
    words: "pawòl sa yo ka fè mal",
  },
};

test("guide language keeps support, feeding and consent details in all four languages", async t => {
  const v = await createServer({
    configFile:false, envFile:false, appType:"custom",
    server:{ middlewareMode:true, hmr:{server:http()}, watch:null },
    optimizeDeps:{noDiscovery:true},
    // The first technique and the Avoid tab are closed on initial server render.
    // Inspect their actual data in this test only; don't change the public component API.
    plugins:[{name:"labor-copy", transform(code,id) {
      if (id.endsWith("/PartnerLaborGuide.jsx")) return code + "\nexport { CONTENT as testContent };";
    }}],
  });
  t.after(() => v.close());
  const guides = {};
  for (const name of ["Feeding", "Village", "MentalHealth", "Labor", "Communication"]) {
    guides[name] = await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/Partner"+name+"Guide.jsx");
  }

  for (const [language, expected] of Object.entries(copy)) {
    await t.test(language, () => {
      const render = (name, activeSection) => renderToStaticMarkup(createElement(
        guides[name].default, { language, activeSection, embedded:true, darkMode:false }
      ));
      const check = (body, markers) => {
        for (const phrase of markers) assert.ok(body.includes(phrase), language + ": missing " + phrase);
      };

      const storage = render("Feeding", 4);
      check(storage, [...expected.storage, "77°F (25°C)", "40°F (4°C)", "0°F (−18°C)"]);
      check(render("Feeding", 2), expected.feeding);
      assert.doesNotMatch(render("Feeding", 0), /#1|predic(tor|tor[eé]s)|prédicteur|predikatè/i);
      const formula = render("Feeding", 5);
      assert.doesNotMatch(formula, /failed lactation|fracaso de la lactancia|échec de l.allaitement|alètman echwe/i);
      const visits = render("Village", 2);
      check(visits, expected.visits);
      assert.doesNotMatch(visits, /3[-–]7/);
      check(render("Village", 5), [expected.meals]);
      const checklist = render("Village", 7);
      check(checklist, expected.checklist);
      assert.equal((checklist.match(/\?/g) || []).length, 9);

      check(render("MentalHealth", 6), expected.listen);
      assert.doesNotMatch(render("MentalHealth", 1), /1 (in|de cada|nan) 10|sur 10|testosterone|testostérone|testostewòn|testosterona/i);
      check(render("Labor", 1), expected.touch);
      check(render("Labor", 6).toLowerCase(), expected.plans);
      const labor = guides.Labor.testContent;
      check(labor.techniques[language][0].how, expected.pressure);
      if (language === "es") {
        assert.doesNotMatch(render("Labor", 4), /No puedes hacerlo/);
        assert.ok(labor.say.es.avoid.some(({avoid}) => avoid.includes("Relájate")));
      }
      if (language === "ht") {
        check(render("Labor", 7), ["pran swen tèt ou"]);
        assert.doesNotMatch(render("Labor", 7), /pran swen tete ou/);
      }
      check(render("Communication", 5), [expected.words]);
      for (const name of Object.keys(guides)) {
        const values = [...render(name, 0).matchAll(/<dd[^>]*>([^<]+)<\/dd>/g)].map(m => m[1]);
        assert.equal(values.length, 4, name);
        for (const value of values) assert.doesNotMatch(value, /^(You|Meal|Both|1 in 10|3-7|#1)$/);
      }
    });
  }
});
