import test from "node:test";
import assert from "node:assert/strict";
import {createServer as http} from "node:http";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

test("communication chapters keep native controls, translated content and one embedded reader", async t => {
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});
  t.after(()=>v.close());
  const {default:Guide}=await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/PartnerCommunicationGuide.jsx");
  for(const language of ["en","es","fr","ht"]) for(let activeSection=0;activeSection<8;activeSection++){
    const render=embedded=>renderToStaticMarkup(createElement(Guide,{language,activeSection,embedded,darkMode:false}));
    const body=render(true),standalone=render(false);
    const article=html=>html.match(/<article[\s\S]*?<\/article>/)[0].replace(/:R[\w]+:/g,":panel:");
    assert.equal(article(body),article(standalone));
    assert.match(body,new RegExp('<article lang="'+language+'"'));
    assert.doesNotMatch(standalone,/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u);
    assert(!body.includes("<select"));assert.equal((standalone.match(/<select/g)||[]).length,2);
    if(activeSection===1){
      const controls=[...body.matchAll(/aria-controls="([^"]+)"/g)];
      assert.equal(controls.length,4);
      for(const [,id] of controls)assert(body.includes('id="'+id+'"'));
      assert.equal((body.match(/aria-expanded="false"/g)||[]).length,4);
    }
    if(activeSection===3){assert(body.includes('aria-pressed="true"'));assert(body.includes('aria-pressed="false"'));}
    if(activeSection===5)assert.equal((body.match(/<blockquote/g)||[]).length,10);
    const concepts={
      en:{1:["Give her time to speak","only if she asks","before consenting","bathed and weighed"],2:["discipline even mean","non-negotiables"],3:["you will feel alone"],4:["at night","postpartum depression"],5:["postpartum depression","not to diagnose"],6:["connection feels like"],7:["more ready","this week specifically"]},
      es:{1:["Dale tiempo para hablar","solo si ella te lo pide","consentimiento","bañen y pesen"],2:["disciplina para cada uno","irrenunciables"],3:["te sientas sola"],4:["por la noche","depresión posparto"],5:["depresión posparto","No intentes diagnosticarla"],6:["sentirse cerca de ti"],7:["más preparada","esta semana en concreto"]},
      fr:{1:["le temps de parler","si elle vous le demande","consentement","baigné et pesé"],2:["discipline pour chacun","compromis"],3:["tu te sentes seule"],4:["la nuit","dépression post-partum"],5:["dépression post-partum","un diagnostic"],6:["proche de vous"],7:["mieux préparée","cette semaine, concrètement"]},
      ht:{1:["Ba l tan pou l pale","si se li menm ki mande","konsantman","benyen tibebe a epi peze"],2:["disiplin vle di pou nou chak","konpwomi"],3:["santi w poukont ou"],4:["lannuit","depresyon apre akouchman"],5:["depresyon apre akouchman","Pa eseye fè dyagnostik"],6:["nou pwòch kounye a"],7:["pi pare","semèn sa a menm"]},
    };
    for(const marker of concepts[language][activeSection]||[])assert(body.includes(marker),language+" "+marker);
  }
});
