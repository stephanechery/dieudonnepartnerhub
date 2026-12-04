import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer as http } from "node:http";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { addedFindings, viewGroups, matchingFindings } from "../data/maternalViewFindings.js";
import { maternalHealthHighlights } from "../data/maternalHealthData.js";
import { findResourceTarget } from "../data/resourcesDashboard.js";
const pack=JSON.parse(readFileSync(new URL("../../language/resources-translations.json",import.meta.url)));
test("new evidence is view-only, localized, source-bound and linked to an exact resource",()=>{
  assert.deepEqual(addedFindings.map(r=>r.value),["76.3%","11.1%","25.0%"]);
  for (const r of addedFindings) {
    assert(!maternalHealthHighlights.some(x=>x.id===r.id));assert(matchingFindings(viewGroups[r.group],r.topic).includes(r));
    assert.equal(findResourceTarget("practical-support",r.target).id,r.target);
    assert.equal(r.source.checkedOn,"2026-12-04");
    assert.equal(r.source.href,r.group==="national"?"https://www.cdc.gov/nchs/products/databriefs/db571.htm":"https://www.marchofdimes.org/peristats/reports/indiana/report-card");
    for(const lang of ["es","ht","fr"])for(const key of ["title","unit","detail","limitation","supportAction"])assert(pack[lang][r[key]],lang+":"+key);
  }
  assert.deepEqual(matchingFindings(viewGroups.partner,"Access to care"),[]);
});
test("More renders one owner link for eligible presentation state and none for a learner",async t=>{
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});t.after(()=>v.close());
  const {default:More}=await v.ssrLoadModule("/src/features/partner-dashboard/pages/MorePage.jsx");
  for(const eligible of [false,true])assert.equal((renderToStaticMarkup(createElement(More,{authUser:{displayName:"Fixture",email:"fixture@example.invalid"},showAdminDashboard:eligible})).match(/href="\/owner-admin"/g)||[]).length,Number(eligible));
});
