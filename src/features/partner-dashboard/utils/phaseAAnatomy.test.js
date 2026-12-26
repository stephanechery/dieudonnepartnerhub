import test from "node:test";
import assert from "node:assert/strict";
import { createServer as http } from "node:http";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const markers = {
  en: {
    fluid: "even without contractions", early: "4 cm she may still be in early labor",
    monitors: "does not reliably measure", agency: "If she asks you to help",
    glossary: ["Oxytocin", "VBAC", "Meconium", "Apgar score"],
    search: "Search terms", urgent: "Seek medical care right away",
    priority: ["Essential", "High priority", "Practical"], when: "WHEN:",
    beforeTerm: "before 37 weeks", change: "I support your choice",
    tasks: ["induction and cesarean", "Charge your phone"], plan: "Not knowing her birth preferences",
  },
  es: {
    fluid: "incluso si no hay contracciones", early: "4 cm puede estar aún en la fase inicial",
    monitors: "no mide con precisión", agency: "Si te pide ayuda",
    glossary: ["Oxitocina", "VBAC", "Meconio", "Puntuación de Apgar"],
    search: "Buscar términos", urgent: "Busquen atención médica de inmediato",
    priority: ["Esencial", "Prioridad alta", "Práctico"], when: "Cuándo:",
    beforeTerm: "antes de las 37 semanas", change: "Apoyo tu decisión",
    tasks: ["inducción y la cesárea", "Carga el teléfono"], plan: "No conocer sus preferencias",
  },
  fr: {
    fluid: "même en l’absence de contractions", early: "4 cm, elle peut encore être en début",
    monitors: "ne mesure pas de façon fiable", agency: "Si elle vous le demande",
    glossary: ["Ocytocine", "VBAC", "Méconium", "Score d’Apgar"],
    search: "Rechercher un terme", urgent: "Consultez immédiatement",
    priority: ["Essentiel", "Prioritaire", "Pratique"], when: "Quand:",
    beforeTerm: "avant 37 semaines", change: "Je soutiens ton choix",
    tasks: ["déclenchement et de la césarienne", "Chargez votre téléphone"], plan: "Ne pas connaître ses souhaits",
  },
  ht: {
    fluid: "menm si li poko gen kontraksyon", early: "4 cm, li ka toujou nan kòmansman",
    monitors: "pa montre avèk presizyon", agency: "Si l mande w èd",
    glossary: ["Oksitosin", "VBAC", "Mekonyòm", "Nòt Apgar"],
    search: "Chèche tèm", urgent: "Chèche swen medikal tousuit",
    priority: ["Nesesè", "Priyorite", "Pratik"], when: "Ki lè:",
    beforeTerm: "anvan 37 semèn", change: "Mwen soutni chwa w",
    tasks: ["pwovoke tranche ak sou sezaryèn", "Chaje telefòn ou"], plan: "Pa konnen ki jan li ta renmen akouche",
  },
};

test("Anatomy and Trimester: localized safety actions, consent, tasks and glossary", async t => {
  const server = await createServer({
    configFile: false, envFile: false, appType: "custom",
    server: { middlewareMode: true, hmr: { server: http() }, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const load = name => server.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/Partner" + name + "Guide.jsx");
  const [{ default: Anatomy }, { default: Trimester }] = await Promise.all([load("Anatomy"), load("Trimester")]);

  for (const [language, m] of Object.entries(markers)) {
    await t.test(language, () => {
      const chapter = (Guide, activeSection) => renderToStaticMarkup(
        createElement(Guide, { embedded: true, language, activeSection })
      );
      const anatomy = Array.from({ length: 8 }, (_, i) => chapter(Anatomy, i));
      const trimester = Array.from({ length: 8 }, (_, i) => chapter(Trimester, i));
      const has = (html, words) => words.forEach(word => assert.ok(html.includes(word), language + ": " + word));
      has(anatomy[0], [m.fluid]);
      has(anatomy[2], [m.early]);
      has(anatomy[4], ["6 cm", "10 cm"]);
      has(anatomy[5], [m.monitors]);
      has(anatomy[6], ["18", "22", "36", "37", m.agency]);
      has(anatomy[7], ['aria-label="' + m.search + '"', ...m.glossary, ">14</dd>"]);
      assert.equal((anatomy[7].match(/<p\b/g) || []).length, 14);
      assert.doesNotMatch(anatomy.join(""), /13\+|35-37|0[.,]5-1 cm|early active labor/);
      assert.doesNotMatch(trimester.join(""), /28%|40%|>2x<|>10\+<|>9mo</);
      for (const index of [1, 2, 3]) has(trimester[index], [m.urgent]);
      has(trimester[4], [m.when, ...m.priority, ...m.tasks, "5-1-1", m.beforeTerm, m.change]);
      assert.equal((trimester[4].match(/aria-pressed="false"/g) || []).length, 10);
      if (language !== "en") assert.doesNotMatch(trimester[4], /WHEN:|>Essential<|>High priority<|>Practical</);
      assert.equal((trimester[5].match(/aria-expanded="false"/g) || []).length, 6);
      assert.equal((trimester[6].match(/aria-expanded="false"/g) || []).length, 8);
      has(trimester[6], [m.plan]);
    });
  }
});
