import test from "node:test";
import assert from "node:assert/strict";
import {createServer as http} from "node:http";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

const markers = {
  "en": [
    [
      "someone in your family",
      "text 988",
      "call 911",
      "callback"
    ],
    [
      "several weeks",
      "daily",
      "at work or at home",
      "partner is afraid",
      "afraid of yourself",
      "three hours"
    ],
    [
      "Which one are you most nervous",
      "wants most from you physically"
    ],
    [
      "words or action",
      "in hard moments"
    ],
    [
      "at least 50",
      "20 workweeks",
      "1,250",
      "75 miles",
      "first year",
      "30 days"
    ],
    [
      "60 days",
      "at least 30 days",
      "uninsured",
      "nutrition risk",
      "under five",
      "six months"
    ]
  ],
  "es": [
    [
      "alguien de tu familia",
      "texto al 988",
      "llama al 911",
      "devuelva la llamada"
    ],
    [
      "varias semanas",
      "a diario",
      "trabajo o en casa",
      "pareja te tiene miedo",
      "miedo de ti mismo",
      "tres horas"
    ],
    [
      "Cuál te pone más nervioso",
      "apoyo físico"
    ],
    [
      "hablar o actuar",
      "momentos difíciles"
    ],
    [
      "al menos 50",
      "20 semanas",
      "1.250",
      "75 millas",
      "primer año",
      "30 días"
    ],
    [
      "60 días",
      "al menos 30 días",
      "sin seguro",
      "riesgo nutricional",
      "cinco años",
      "seis meses"
    ]
  ],
  "ht": [
    [
      "moun nan fanmi w",
      "mesaj tèks nan 988",
      "rele 911",
      "rele w tounen"
    ],
    [
      "plizyè semèn",
      "chak jou",
      "travay oswa lakay",
      "patnè w pè w",
      "pè tèt ou",
      "twa èdtan"
    ],
    [
      "ki fè w pi enkyè",
      "sipò fizik"
    ],
    [
      "pale oswa aji",
      "moman difisil"
    ],
    [
      "omwen 50",
      "20 semèn",
      "1 250",
      "75 mil",
      "premye ane",
      "30 jou"
    ],
    [
      "60 jou",
      "omwen 30 jou",
      "san asirans",
      "nitrisyon",
      "senkan",
      "sis mwa"
    ]
  ],
  "fr": [
    [
      "membre de votre famille",
      "SMS au 988",
      "appelez le 911",
      "qu’on vous rappelle"
    ],
    [
      "plusieurs semaines",
      "chaque jour",
      "travail ou à la maison",
      "partenaire a peur",
      "peur de vous-même",
      "trois heures"
    ],
    [
      "Laquelle vous inquiète",
      "soutien physique"
    ],
    [
      "parler ou d’agir",
      "moments difficiles"
    ],
    [
      "au moins 50",
      "20 semaines",
      "1 250",
      "75 miles",
      "première année",
      "30 jours"
    ],
    [
      "60 jours",
      "au moins 30 jours",
      "non assurés",
      "risque nutritionnel",
      "cinq ans",
      "six mois"
    ]
  ]
};

test("Labor chapter six has three agency-centered examples in each language, not chapter one", async t=>{
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});t.after(()=>v.close());
  const {default:Guide}=await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/PartnerLaborGuide.jsx");
  const anchors={"en":["only if she asks","urgent care","How would you like me to help","explain the options to her","what you want now"],"es":["solo si ella te lo pide","atención urgente","Cómo te gustaría","explicarle las opciones","lo que quieres ahora"],"fr":["si elle vous le demande","soins urgents","Comment aimerais-tu","lui expliquer les options","soutiens ton choix"],"ht":["sèlman si li mande w","swen ijan","Ki jan ou ta renmen","ki chwa li genyen","soutni chwa w"]};
  for(const [language,terms] of Object.entries(anchors)){
    for(const embedded of [false,true]){
      const html=renderToStaticMarkup(createElement(Guide,{language,activeSection:5,embedded}));
      assert.equal((html.match(/<blockquote/g)||[]).length,3);
      for(const term of terms)assert(html.includes(term),language+" "+term);
      const label=html.match(/<h4[^>]*>([^<]+)<\/h4>/)[1];
      assert(html.includes(label+"</dt><dd class=\"font-bold\">3</dd>"),language+" figure must match the list");
    }
  }
});

test("four languages retain U.S. crisis actions, labor reflections and qualified benefits", async t=>{
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});t.after(()=>v.close());
  for(const [language,strings] of Object.entries(markers)){
    for(const [name,activeSection,index] of [["MentalHealth",1,0],["MentalHealth",5,0],["MentalHealth",5,1],["Labor",2,2],["Labor",4,3],["Finance",1,4],["Finance",4,5]]){
      const {default:G}=await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/Partner"+name+"Guide.jsx");
      const html=renderToStaticMarkup(createElement(G,{language,activeSection,embedded:true}));
      for(const word of strings[index])assert(html.includes(word),language+" "+name+" "+word);
      if(name==="MentalHealth")assert.doesNotMatch(html,/3114|112/);
      if(name==="Labor"&&language!=="en")assert.doesNotMatch(html,/Have you practiced|your instinct|You need to be present/);
    }
  }
});
