import test from "node:test";
import assert from "node:assert/strict";
import {createServer as http} from "node:http";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

test("reading position follows the open chapter independently of explicit completion",async t=>{
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});
  t.after(()=>v.close());
  const {default:Shell}=await v.ssrLoadModule("/src/features/partner-dashboard/components/GuideShell.jsx");
  const ids=["a","b","c","d","e","f","g","h"];
  for(const [index,count] of [[0,0],[7,0],[6,1],[7,8],[0,8]]){
    const html=renderToStaticMarkup(createElement(Shell,{guide:{title:"Test",phase:"",summary:""},sectionIds:ids,sectionLabels:ids,activeSection:index,completedSections:new Set(ids.slice(0,count)),completionPercent:Math.round(count*100/8)}));
    assert(html.includes('aria-label="Reading position" aria-valuetext="Section '+(index+1)+' of 8" aria-valuemin="0" aria-valuemax="8" aria-valuenow="'+(index+1)+'"'));
    assert(html.includes('style="width:'+((index+1)*12.5)+'%"'));
    assert(html.includes('Sections marked complete: '+count+'/8 ('+Math.round(count*100/8)+'%)'));
    assert(html.includes(index<count?'Undo completion for this section':'Mark this section complete'));
  }
});

test("all seven guide readers preserve eight localized chapters and standalone access", async t=>{
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});
  t.after(()=>v.close());
  for(const name of ["Trimester","Labor","MentalHealth","Anatomy","Feeding","Finance","Village"]){
    const {default:Guide}=await v.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/Partner"+name+"Guide.jsx");
    for(const language of ["en","es","fr","ht"]) for(let activeSection=0;activeSection<8;activeSection++){
      const render=embedded=>renderToStaticMarkup(createElement(Guide,{embedded,language,activeSection,darkMode:false}));
      const embedded=render(true),standalone=render(false);
      assert(embedded.includes('data-reader-section="'+activeSection+'" lang="'+language+'"'),name);
      assert.match(embedded,/<h3[^>]*>[^<]+<\/h3>/);
      assert.match(embedded,/<details[^>]*><summary/);
      assert(!embedded.includes("<select"));
      assert.equal((standalone.match(/<select/g)||[]).length,2);
      assert(!/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(embedded.replace(/<[^>]+>/g,"")),name+" "+language+" "+activeSection);
    }
  }
});
