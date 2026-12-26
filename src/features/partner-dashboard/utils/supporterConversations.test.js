import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evidenceConversations } from "../data/evidenceConversations.js";
import { viewGroups } from "../data/maternalViewFindings.js";
import { supporterCheckIn, todaySupportContexts, todaySupportPlans } from "../data/todaySupport.js";
import { resourceSections } from "../data/resourcesDashboard.js";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const translated = JSON.parse(read("../../language/resources-translations.json"));

test("all three Maternal Data views have translated, optional examples separate from evidence", () => {
  const findings = Object.values(viewGroups).flat();
  assert.deepEqual(Object.keys(evidenceConversations).sort(), findings.map(f => f.id).sort());
  for (const finding of findings) {
    const example = evidenceConversations[finding.id];
    assert.ok(example?.trim(), finding.id);
    assert.notEqual(example, finding.supportAction);
    assert.doesNotMatch(example, /https?:|\d/);
    for (const lang of ["es", "fr", "ht"]) {
      assert.ok(translated[lang][example]?.trim(), lang + ": " + finding.id);
      assert.notEqual(translated[lang][example], example);
      assert.ok(translated[lang]["What could I say?"]);
    }
  }
  const page = read("../pages/MaternalDataPage.jsx");
  assert.match(page, /One next step[\s\S]+\{helpLink\}[\s\S]+example && <details[\s\S]+What could I say\?/);
});

test("the private supporter choice is a view, not another plan or completion", () => {
  assert.equal(todaySupportContexts.length, 8);
  assert.equal(todaySupportPlans.filter(p => p.context === "mood").length, 1);
  assert.ok(!("id" in supporterCheckIn));
  const card = read("../components/TodaySupportCard.jsx");
  assert.match(card, /type="radio" name="mood-support"/);
  assert.match(card, /onChange=\{\(\) => setForSelf\(self\)\}/);
  assert.match(card, /setForSelf\(false\)/);
  assert.doesNotMatch(card, /localStorage|sessionStorage|fetch\(|sendBeacon/);
  const resources = resourceSections.find(s => s.id === "mental-health").resources;
  for (const id of ["dad-support", "maternal-mental-health-hotline"]) {
    assert.ok(resources.some(r => r.id === id));
    assert.ok(card.includes("/resources/mental-health?resource=" + id));
  }
  for (const lang of ["es", "fr", "ht"]) {
    const tx = translated[lang];
    for (const text of [...Object.values(supporterCheckIn), "Who needs support?", "I’m supporting her", "I could use support, too"]) {
      assert.ok(tx[text]?.trim() && tx[text] !== text, lang + ": " + text);
    }
    assert.match(tx[supporterCheckIn.watchPoint], /911.*988/);
  }
});
