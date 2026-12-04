import test from "node:test";
import assert from "node:assert/strict";
import {createServer as http} from "node:http";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

test("all complications chapters use the same localized, emoji-free reader inside and outside the shell", async t => {
  const v = await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});
  t.after(()=>v.close());
  const {default: Guide} = await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/PartnerComplicationsGuide.jsx");
  for (const language of ["en","es","fr","ht"]) for (let activeSection=0;activeSection<8;activeSection++) {
    const render = embedded=>renderToStaticMarkup(createElement(Guide,{language,activeSection,embedded,darkMode:false}));
    const inside=render(true), outside=render(false);
    const article=html=>html.match(/<article[\s\S]*?<\/article>/)[0].replace(/:R[\w]+:/g,":panel:");
    assert.equal(article(inside),article(outside));
    for(const html of [inside,outside]){
      assert.match(html,new RegExp('<article lang="'+language+'"'));
      assert.doesNotMatch(html,/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u);
      assert.equal(html.includes('src="/assets/nicu-care-team.jpg"'), activeSection===3);
      assert.equal(html.includes('class="lucide lucide-shield-alert'),activeSection===2 || activeSection===3);
      if(activeSection===5){assert.equal((html.match(/aria-pressed=/g)||[]).length,4);assert(!html.includes("<img"));}
    }
    assert(!inside.includes("<select"));assert.equal((outside.match(/<select/g)||[]).length,2);
  }
});
