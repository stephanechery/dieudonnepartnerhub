import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import { partnerCurriculum } from "./curriculum.js";
import {
  buildPartnerPlatformSearchIndex,
  getPartnerPlatformAskCandidateIds,
  localizePartnerPlatformSearchIndex,
  searchPartnerPlatform,
} from "./partnerPlatformSearch.js";

const index = buildPartnerPlatformSearchIndex(partnerCurriculum);

test("search index covers each Partner Platform content type", () => {
  const kinds = new Set(index.map((entry) => entry.kind));
  assert.deepEqual(kinds, new Set(["lesson", "guide", "video", "data", "resource"]));
});

test("practical resources match local and translated searches and link to stable entries", () => {
  const catalog = JSON.parse(fs.readFileSync(new URL("../../language/resources-translations.json", import.meta.url), "utf8"));
  assert.deepEqual(searchPartnerPlatform(index, "wic").map(entry => entry.resourceId), ["indiana-wic"]);
  assert.equal(searchPartnerPlatform(index, "ride")[0].resourceId, "indiana-transport");
  for (const [lang, transport] of [["en", "ride"], ["es", "transporte"], ["fr", "transport"], ["ht", "transpò"]]) {
    const tx = (value) => catalog[lang]?.[value] || value;
    const localized = localizePartnerPlatformSearchIndex(index, tx);
    for (const [query, id] of [["wic", "indiana-wic"], [transport, "indiana-transport"]]) {
      const [result] = searchPartnerPlatform(localized, query);
      assert.equal(result?.resourceId, id, `${lang}: ${query}`);
      assert.equal(result.region, "Indiana");
      assert.ok(result.sectionId);
    }
  }
  for (const query of ["ride to an appointment", "transporte a la cita", "transport pour un rendez-vous", "transpò pou randevou"]) {
    assert.equal(searchPartnerPlatform(index, query)[0].resourceId, "indiana-transport");
  }
  const source = fs.readFileSync(new URL("../components/PartnerPlatformDiscovery.jsx", import.meta.url), "utf8");
  assert.match(source, /href: `\/partner-dashboard\/resources\/\$\{result\.sectionId\}\?resource=\$\{result\.resourceId\}`/);
  assert.match(source, /data-return-id/);
  assert.match(source, /searchPartnerPlatform\(localizedIndex, query, localizedIndex\.length\)/);
});

test("resources do not change Ask candidate IDs", () => {
  const withoutResources = index.filter((entry) => entry.kind !== "resource");
  for (const query of ["WIC", "ride to care", "urgent warning signs"]) {
    assert.deepEqual(getPartnerPlatformAskCandidateIds(index, query), getPartnerPlatformAskCandidateIds(withoutResources, query));
  }
});

test("everyday needs find existing resources without substring false positives", () => {
  for (const [query, id] of [
    ["WIC food", "indiana-wic"], ["self harm", "call-text-988"], ["bleeding and a ride", "urgent-warning-signs"],
    ["I am a dad and I feel overwhelmed", "partner-mental-health"], ["bay tibebe a manje", "feeding-support"],
    ["ride", "indiana-transport"], ["ride to an appointment", "indiana-transport"],
    ["I need a ride", "indiana-transport"], ["We need a ride to the doctor", "indiana-transport"],
    ["groceries", "food-bank"], ["I need help with food", "food-bank"],
    ["help for dads", "dad-support"], ["I feel overwhelmed", "partner-mental-health"],
    ["necesito transporte", "indiana-transport"], ["necesito comida", "food-bank"], ["ayuda para padres", "dad-support"],
    ["besoin de transport", "indiana-transport"], ["besoin de nourriture", "food-bank"], ["aide pour les peres", "dad-support"],
    ["mwen bezwen woulib", "indiana-transport"], ["mwen bezwen manje", "food-bank"], ["ede papa", "dad-support"],
  ]) assert.equal(searchPartnerPlatform(index, query)[0]?.resourceId, id, query);
  assert.ok(!searchPartnerPlatform(index, "twice").some(entry => entry.resourceId === "indiana-wic"));
  for (const query of ["pride", "unrelatedxyz"]) assert.deepEqual(searchPartnerPlatform(index, query), [], query);
  assert.equal(searchPartnerPlatform(index, "feeding")[0]?.resourceId === "food-bank", false);
  const mixed = searchPartnerPlatform(index, "bleeding and need a ride");
  assert.equal(mixed[0]?.safety, true);
  assert.ok(mixed.some(entry => entry.resourceId === "indiana-transport"));
  for (const query of ["sangrado y transporte", "saignement et transport", "senyen ak woulib"]) {
    assert.equal(searchPartnerPlatform(index, query)[0]?.safety, true, query);
  }
});

test("safety intent ranks urgent content before general matches", () => {
  const results = searchPartnerPlatform(index, "urgent warning signs");
  assert.ok(results.length > 0);
  assert.equal(results[0].safety, true);
});

test("racial disparity and Indiana searches find maternal data", () => {
  const disparity = searchPartnerPlatform(index, "racial disparity");
  assert.ok(disparity.some((entry) => entry.id === "data:national-racial-disparity"));

  const indiana = searchPartnerPlatform(index, "Indiana data");
  assert.ok(indiana.some((entry) => entry.id === "data:indiana-overview"));
  assert.ok(indiana.some((entry) => entry.id === "data:indiana-racial-disparity"));
});

test("father impact searches find equipped-partner evidence", () => {
  const results = searchPartnerPlatform(index, "father impact");
  assert.ok(results.some((entry) => entry.id === "data:partner-breastfeeding"));
  assert.ok(results.some((entry) => entry.id === "data:partner-practical-help"));

  const labor = searchPartnerPlatform(index, "equipped labor support");
  assert.ok(labor.some((entry) => entry.id === "data:partner-labor-support"));
});

test("maternal disparity data is searchable in the selected language", () => {
  const catalogs = JSON.parse(
    fs.readFileSync(new URL("../../language/discovery-translations.json", import.meta.url), "utf8")
  );
  const tx = (value) => catalogs.ht[value] || value;
  const localizedIndex = localizePartnerPlatformSearchIndex(index, tx);
  const results = searchPartnerPlatform(localizedIndex, "disparite rasyal");
  assert.ok(results.some((entry) => entry.id === "data:national-racial-disparity"));
});

test("short or empty queries do not produce noisy results", () => {
  assert.deepEqual(searchPartnerPlatform(index, ""), []);
  assert.deepEqual(searchPartnerPlatform(index, "a"), []);
});

test("natural-language Ask hints are relaxed, bounded, and multilingual", () => {
  const english = getPartnerPlatformAskCandidateIds(
    index,
    "What can a father do to help during labor?"
  );
  assert.ok(english.some((id) => id.includes("labor")));
  assert.ok(english.length <= 6);

  const catalogs = JSON.parse(
    fs.readFileSync(new URL("../../language/discovery-translations.json", import.meta.url), "utf8")
  );
  const tx = (value) => catalogs.ht[value] || value;
  const localizedIndex = localizePartnerPlatformSearchIndex(index, tx);
  const haitianCreole = getPartnerPlatformAskCandidateIds(
    localizedIndex,
    "Kisa done yo di sou disparite rasyal?"
  );
  assert.ok(haitianCreole.some((id) => id === "data:national-racial-disparity"));
});
