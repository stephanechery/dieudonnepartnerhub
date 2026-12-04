import test from "node:test";
import assert from "node:assert/strict";
import {createServer as http} from "node:http";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

test("all postpartum chapters use the same localized, emoji-free reader inside and outside the shell", async t => {
  const v = await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});
  t.after(()=>v.close());
  const {default: Guide} = await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/PartnerPostpartumGuide.jsx");
  for (const language of ["en","es","fr","ht"]) for (let activeSection=0;activeSection<8;activeSection++) {
    const render = embedded=>renderToStaticMarkup(createElement(Guide,{language,activeSection,embedded,darkMode:false}));
    const inside=render(true), outside=render(false);
    const article=html=>html.match(/<article[\s\S]*?<\/article>/)[0].replace(/:R[\w]+:/g,":panel:");
    assert.equal(article(inside),article(outside));
    for(const html of [inside,outside]){
      assert.match(html,new RegExp('<article lang="'+language+'"'));
      assert.doesNotMatch(html,/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u);
      assert.equal(html.includes('class="lucide lucide-shield-alert'),activeSection===2 || activeSection===6);
      assert.equal((html.match(/aria-expanded="false"/g)||[]).length,activeSection===2?4:0);
      if (activeSection===2) assert.match(html,/<aside[\s\S]*?<ul[\s\S]*?<\/aside>/);
      if (language==="ht") {
        assert(html.includes("KATRIYÈM TRIMÈS"));
        assert(!/twazyèm trimès/i.test(html));
        if(activeSection===7) assert(html.includes("katriyèm trimès la"));
      }
      if(activeSection===2 || activeSection===6){
        const markers={
          en:["emergency department","Do not wait","the baby would be better off without her","harming herself or the baby","out of touch with reality","In the U.S., call 911","immediate danger","Contact her care team promptly","even when the baby sleeps","she is not eating","not signs of weakness"],
          es:["urgencias más cercano","No esperes","el bebé estaría mejor sin ella","hacerse daño o en hacerle daño al bebé","contacto con la realidad","En Estados Unidos, llama al 911","peligro inmediato","Comunícate pronto","ni siquiera cuando duerme el bebé","no está comiendo","no señales de debilidad"],
          fr:["urgences le plus proche","N’attendez pas","le bébé serait mieux sans elle","se faire du mal ou à faire du mal au bébé","contact avec la réalité","Aux États-Unis, appelez le 911","danger immédiat","Contactez rapidement","même quand le bébé dort","ne mange pas","pas des signes de faiblesse"],
          ht:["sèvis ijans lopital ki pi pre a","Pa tann","tibebe a t ap pi byen san li","fè tèt li mal oswa fè tibebe a mal","kontak ak reyalite a","Ozetazini, rele 911","an danje kounye a","Kontakte ekip swen li a san pèdi tan","menm lè tibebe a ap dòmi","li pa manje","pa siy feblès"],
        };
        const visible=article(html).split(/<details|aria-expanded=/)[0];
        for(const marker of markers[language]) assert(visible.includes(marker),marker);
        assert.doesNotMatch(article(html),/\b112\b|appelez le 15/i);
      }
    }
    assert(!inside.includes("<select"));assert.equal((outside.match(/<select/g)||[]).length,2);
  }
});
