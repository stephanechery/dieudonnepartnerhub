import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { maternalHealthSources } from "../data/maternalHealthData.js";
import { addedFindings, viewGroups } from "../data/maternalViewFindings.js";
import { partnerHubEvidence } from "../data/partnerHubEvidence.js";
import { resourceContactDetails } from "../data/resourceContactDetails.js";
import { resourceSources, resourceSections } from "../data/resourcesDashboard.js";

const findings = Object.values(viewGroups).flat();
const byId = id => findings.find(row => row.id === id);
const resources = resourceSections.flatMap(section => section.resources);
const reviewedOn = "2026-12-25";

test("Indiana's overlapping five-year rates retain distinct editions and do not become a trend", () => {
  const historical = byId("indiana-maternal-mortality");
  const current = byId("indiana-maternal-mortality-2020-2024");
  assert.equal(historical.value, "31.4");
  assert.match(historical.scope, /2019–2023/);
  assert.equal(historical.source.href, "https://www.marchofdimes.org/peristats/assets/s3/reports/archives/March-of-Dimes-2025-Full-Report-Card.pdf#page=76");
  assert.equal(byId("indiana-prenatal-care").source, historical.source);
  assert.equal(byId("indiana-prenatal-care").value, "16.1%");
  assert.equal(current.value, "29.7");
  assert.match(current.scope, /2020–2024 combined/);
  assert.equal(current.unit, "maternal deaths per 100,000 births");
  assert.match(current.detail, /42 days/);
  assert.match(current.limitation, /overlap/);
  assert.notEqual(current.source.href, historical.source.href);
  assert.equal(byId("indiana-overview").value, "69");
  assert.match(byId("indiana-overview").unit, /one year/);
  assert.equal(byId("national-overview").value, "17.9");
  assert.match(byId("national-overview").scope, /2024 final/);
});

test("case definitions distinguish hospital deliveries, live births and reported closures", () => {
  const morbidity = byId("indiana-severe-morbidity");
  assert.match(morbidity.scope, /2023 hospital deliveries/);
  assert.equal(morbidity.unit, "cases per 10,000 hospital deliveries");
  assert.match(morbidity.limitation, /transfusion alone does not count/);
  assert.match(morbidity.source.label, /AHRQ\/HCUP/);
  const preterm = byId("indiana-preterm-births");
  assert.match(preterm.unit, /live births with known gestational age/);
  assert.match(preterm.detail, /Marion County, 12.4% of live births with known gestational age/);
  const closures = byId("national-delivery-unit-closures");
  assert.match(closures.scope, /2024 to early 2026/);
  assert.match(closures.unit, /publicly reported unit closures across 35 states/);
  assert.match(closures.detail, /91 counties/);
  assert.match(closures.limitation, /may not have been reported/);
  assert.equal(new Set(findings.map(row => row.id)).size, findings.length);
  const askIds = new Set(partnerHubEvidence.map(entry => entry.id));
  for (const row of addedFindings) assert(!askIds.has("data:" + row.id));
});

test("published contact channels and their translated labels match the source review", () => {
  const translations = JSON.parse(readFileSync(new URL("../../language/resources-translations.json", import.meta.url)));
  const numbers = {};
  for (const item of resources) {
    const actions = item.actions.filter(action => /^(tel|sms):/.test(action.href));
    if (!actions.length) continue;
    numbers[item.id] = actions.map(action => action.href);
    for (const action of actions) {
      const digits = item.id === "indiana-211" ? "211" : action.href.split(":")[1];
      for (const label of [action.label, ...Object.values(translations).map(pack => pack[action.label])]) {
        assert.equal(label?.replace(/\D/g, ""), digits, item.id);
      }
    }
  }
  assert.deepEqual(numbers, {
    "call-911": ["tel:911"],
    "call-text-988": ["tel:988", "sms:988"],
    "maternal-mental-health-hotline": ["tel:18338526262", "sms:18338526262"],
    "mental-health-988": ["tel:988", "sms:988"],
    "indiana-moms-helpline": ["tel:18446246667"],
    "indiana-211": ["tel:8662119966"],
  });
});

test("source and contact timestamps reflect the review, not a runtime clock", () => {
  const external = Object.values(resourceSources).filter(source => source.kind === "external");
  for (const source of [...external, ...Object.values(maternalHealthSources), ...addedFindings.map(row => row.source)]) {
    assert.equal(source.checkedOn, reviewedOn, source.label);
    assert.equal(new URL(source.href).protocol, "https:");
  }
  for (const [id, contact] of Object.entries(resourceContactDetails)) {
    const item = resources.find(resource => resource.id === id);
    assert.equal(contact.checkedOn, item.source.checkedOn);
    assert.equal(contact.source, item.source.href);
  }
});
