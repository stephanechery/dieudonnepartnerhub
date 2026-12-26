import test from "node:test";
import assert from "node:assert/strict";
import {createServer as http} from "node:http";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

const checks = {
  en: {
    urgent: "medical care immediately", noWait: "Do not wait", danger: "immediate danger",
    year: "year after birth", discharge: "her discharge instructions",
    bleeding: ["heavy bleeding", "large blood clots"], physical: ["heart is racing", "trouble breathing", "Do not assume"],
    mood: ["About 1 in 8", "recent live birth", "reported postpartum depression symptoms"],
    sleep: ["feeding and care plan", "Wake her", "pumping", "Do not skip or delay"],
    pressure: ["severe headache", "persists", "gets worse", "after birth"],
    early: ["regular contractions", "pelvic pressure", "low back pain", "vaginal discharge", "leaking fluid"],
    nicu: ["babies born in the U.S.", "take notes", "mental health support"],
    followUp: "4 to 12 weeks after birth",
    loss: ["women who know they are pregnant", "1 in 175 births", "Tell me about", "ritual", "checking in"],
    rest: ["bed tray", "activities you can do together"],
  },
  es: {
    urgent: "atención médica de inmediato", noWait: "No esperes", danger: "peligro inmediato",
    year: "primer año después del parto", discharge: "indicaciones del alta",
    bleeding: ["sangrado abundante", "coágulos grandes"], physical: ["corazón le late muy rápido", "le cuesta respirar", "No des por hecho"],
    mood: ["1 de cada 8", "nacimiento reciente de un bebé vivo", "informaron síntomas"],
    sleep: ["plan de alimentación y cuidados", "Despiértala", "extraerse leche", "no omitas ni retrases"],
    pressure: ["Dolor de cabeza intenso", "persiste", "empeora", "después del parto"],
    early: ["contracciones regulares", "presión en la pelvis", "parte baja de la espalda", "flujo vaginal", "pérdida de líquido"],
    nicu: ["bebés nacidos en Estados Unidos", "toma notas", "salud mental"],
    followUp: "4 y 12 semanas después del parto",
    loss: ["mujeres que saben que están embarazadas", "1 de cada 175 bebés", "Háblame de tu bebé", "ritual", "Sigue preguntándole"],
    rest: ["bandeja de cama", "actividades para hacer juntos"],
  },
  fr: {
    urgent: "soins médicaux immédiatement", panelUrgent: "soigner immédiatement au service des urgences", noWait: "N’attendez", danger: "danger immédiat",
    year: "première année après l’accouchement", discharge: "consignes de sortie",
    bleeding: ["saigne abondamment", "gros caillots de sang"], physical: ["cœur bat très vite", "du mal à respirer", "Ne mettez pas"],
    mood: ["1 sur 8", "naissance vivante", "signalé des symptômes"],
    sleep: ["plan d’alimentation et de soins", "Réveillez-la", "tirer son lait", "Ne sautez ni ne retardez"],
    pressure: ["Mal de tête intense", "persistant", "s’aggrave", "après l’accouchement"],
    early: ["contractions régulières", "pression dans le bassin", "bas du dos", "pertes vaginales", "fuite de liquide"],
    nicu: ["né aux États-Unis", "prenez des notes", "soutien psychologique"],
    followUp: "4 et 12 semaines après l’accouchement",
    loss: ["femmes qui se savent enceintes", "1 bébé sur 175", "Parle-moi de ton bébé", "rituel", "prendre de ses nouvelles"],
    rest: ["plateau de lit", "activités à faire ensemble"],
  },
  ht: {
    urgent: "swen medikal tousuit", noWait: "Pa tann", danger: "an danje kounye a",
    year: "premye ane apre akouchman an", discharge: "lè l kite lopital la",
    bleeding: ["senyen anpil", "gwo boul san"], physical: ["Kè l ap bat vit", "difikilte pou l respire", "Pa panse"],
    mood: ["1 sou 8", "fèk akouche yon tibebe vivan", "sondaj la yo te gen sentòm"],
    sleep: ["ekip swen an", "Reveye l", "tire lèt", "Pa sote ni retade"],
    pressure: ["Gwo tèt fè mal", "pa pase", "pi rèd", "apre akouchman"],
    early: ["kontraksyon regilye", "presyon nan basen", "anba do", "sekresyon vajinal", "likid k ap koule"],
    nicu: ["tibebe ki te fèt Ozetazini", "pran nòt", "sante mantal"],
    followUp: "4 ak 12 semèn apre akouchman",
    loss: ["fanm ki konnen yo ansent", "1 sou 175 tibebe", "Pale m de tibebe w", "yon rit", "Kontinye mande"],
    rest: ["plato pou kabann", "aktivite nou ka fè ansanm"],
  },
};

function contains(text, terms) {
  for (const term of terms) assert(text.toLowerCase().includes(term.toLowerCase()), "Missing: " + term);
}

test("localized warning signs, care plans and evidence stay together in both guide readers", async t => {
  const vite = await createServer({
    configFile:false, envFile:false, appType:"custom",
    server:{middlewareMode:true, hmr:{server:http()}, watch:null}, optimizeDeps:{noDiscovery:true},
  });
  t.after(() => vite.close());
  const guide = async name => (await vite.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/Partner" + name + "Guide.jsx")).default;
  const Postpartum = await guide("Postpartum");
  const Complications = await guide("Complications");

  for (const [language, c] of Object.entries(checks)) {
    const chapter = (Guide, activeSection) => renderToStaticMarkup(createElement(Guide, {language, activeSection, embedded:true}));
    await t.test(language + ": warning signs precede closed mood controls and the sleep plan protects feeds", () => {
      contains(chapter(Postpartum, 0), [c.year]);
      const healing = chapter(Postpartum, 1);
      contains(healing, [c.discharge]);
      assert.doesNotMatch(healing, /10 lbs|4-5 kg|ibuprofen|ibuprofeno|ibuprofène|ibipwofèn/i);
      const firstItem = healing.match(/<dd>(.*?)<\/dd>/)[1];
      contains(firstItem, [...c.bleeding, c.urgent, c.noWait]);
      const mood = chapter(Postpartum, 2);
      for (const html of [mood, chapter(Postpartum, 6)]) {
        const panel = html.split(/<details|aria-expanded=/)[0].match(/<aside[^>]*>(.*?)<\/aside>/)[1];
        contains(panel, [...c.bleeding, ...c.physical, c.panelUrgent ?? c.urgent, c.noWait, "911", c.danger]);
      }
      const anxiety = [...mood.matchAll(/<div id="[^"]+" hidden=""[^>]*>(.*?)<\/dl>/g)][2][1];
      for (const term of c.physical.slice(0,2)) assert(!anxiety.toLowerCase().includes(term.toLowerCase()));
      contains(mood.split("<details")[1], [...c.mood, "2018"]);
      const sleep = chapter(Postpartum, 3);
      contains(sleep, c.sleep);
      assert.doesNotMatch(sleep, /3-4 AM|3-4h|full night weekly|noche completa semanalmente|nuit complète par semaine|lannuit konplè chak semèn/i);
    });
    await t.test(language + ": preeclampsia and preterm signs prompt care without waiting", () => {
      const pressure = chapter(Complications, 2);
      const nicu = chapter(Complications, 3);
      const warning = html => html.match(/<section[^>]*border-amber-500[^>]*>(.*?)<\/section>/)[1];
      contains(warning(pressure), [...c.pressure.slice(0,3), c.urgent, c.noWait]);
      contains(pressure, [c.pressure[3]]);
      assert.doesNotMatch(pressure, /ac[eé]tamin[oò]|parac[eé]tamol/i);
      contains(warning(nicu), ["37", ...c.early, c.urgent, c.noWait]);
      contains(nicu, ["2022", ...c.nicu]);
    });
    await t.test(language + ": follow-up, loss support and background denominators stay aligned", () => {
      contains(chapter(Complications, 1), [c.followUp]);
      contains(chapter(Complications, 4), c.rest);
      const loss = chapter(Complications, 5);
      contains(loss.split("<details")[0], c.loss);
      assert(!loss.includes("<img"));
      const figures = html => [...html.split("<details")[1].matchAll(/<dt[^>]*>(.*?)<\/dt><dd[^>]*>(.*?)<\/dd>/g)]
        .map(([, name, number]) => name + ": " + number);
      const shared = figures(loss).slice(0,3);
      assert.equal(shared.length, 3);
      contains(shared.join(" "), ["2021", "HHS", "MedlinePlus", c.loss[0]]);
      assert.match(shared[2], /10\s*%.*25\s*%/);
      assert.deepEqual(figures(chapter(Complications, 3)), shared);
    });
  }
});
