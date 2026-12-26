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
const catalog = name => JSON.parse(readFileSync(new URL(`../../language/${name}-translations.json`, import.meta.url)));
const pack = catalog("resources");
const discovery = catalog("discovery");
test("new evidence is view-only, localized, source-bound and linked to an exact resource",()=>{
  const stateReport = "https://www.marchofdimes.org/peristats/assets/s3/reports/documents/March-of-Dimes-2026-Full-Report-Card.pdf#page=82";
  const expected = {
    "national-first-trimester": ["76.3%", "https://www.cdc.gov/nchs/products/databriefs/db571.htm"],
    "indiana-preterm-births": ["11.1%", "https://www.marchofdimes.org/peristats/reports/indiana/report-card"],
    "indiana-first-birth-cesarean": ["25.0%", stateReport],
    "national-delivery-unit-closures": ["96", "https://www.marchofdimes.org/sites/default/files/2026-08/MCDR_2026_Report_English.pdf#page=23"],
    "indiana-maternal-mortality-2020-2024": ["29.7", stateReport],
    "indiana-severe-morbidity": ["87.8", stateReport],
  };
  assert.deepEqual(addedFindings.map(r => r.id), Object.keys(expected));
  for (const r of addedFindings) {
    assert(!maternalHealthHighlights.some(x=>x.id===r.id));assert(matchingFindings(viewGroups[r.group],r.topic).includes(r));
    assert.equal(findResourceTarget("practical-support",r.target).id,r.target);
    assert.equal(r.source.checkedOn, "2026-12-25");
    assert.deepEqual([r.value, r.source.href], expected[r.id]);
    for (const lang of ["es", "ht", "fr"]) {
      const translations = { ...discovery[lang], ...pack[lang] };
      for (const text of [r.scope, r.title, r.unit, r.detail, r.limitation, r.supportAction, r.source.label]) {
        assert(translations[text]?.trim(), lang + ": " + text);
      }
    }
  }
  assert.deepEqual(matchingFindings(viewGroups.partner,"Access to care"),[]);
});
test("More renders one owner link for eligible presentation state and none for a learner",async t=>{
  const v=await createServer({configFile:false,envFile:false,server:{middlewareMode:true,hmr:{server:http()},watch:null},optimizeDeps:{noDiscovery:true},appType:"custom"});t.after(()=>v.close());
  const {default:More}=await v.ssrLoadModule("/src/features/partner-dashboard/pages/MorePage.jsx");
  for(const eligible of [false,true])assert.equal((renderToStaticMarkup(createElement(More,{authUser:{displayName:"Fixture",email:"fixture@example.invalid"},showAdminDashboard:eligible})).match(/href="\/owner-admin"/g)||[]).length,Number(eligible));
});
