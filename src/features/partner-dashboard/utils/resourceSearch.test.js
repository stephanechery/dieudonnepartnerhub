import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { searchResources, normalizeResourceQuery } from "./resourceSearch.js";
import { resourceSections, resourceRegion } from "../data/resourcesDashboard.js";
import { maternalHealthHighlights } from "../data/maternalHealthData.js";

test("resource search normalizes accents and matches all words without mutating the catalog", () => {
  const before = JSON.stringify(resourceSections);
  assert.equal(normalizeResourceQuery("  Santé, MANJE! "), "sante manje");
  assert.ok(searchResources(resourceSections, {query: "food bank"}).length);
  assert.ok(searchResources(resourceSections, {query: "health center"}).length);
  assert.equal(searchResources(resourceSections, {query: "zzzznonexistent"}).length, 0);
  assert.equal(JSON.stringify(resourceSections), before);
});

test("search respects need and region filters and does not duplicate resources", () => {
  const results = searchResources(resourceSections, {region: "Indiana"});
  assert.ok(results.length);
  assert.ok(results.every(({resource}) => resourceRegion(resource) === "Indiana"));
  const section = resourceSections[0];
  assert.ok(searchResources(resourceSections, {need: section.id}).every(result => result.section.id === section.id));
  const all = searchResources([...resourceSections, ...resourceSections]);
  assert.equal(all.length, new Set(all.map(({resource}) => resource.id)).size);
});

test("everyday local queries rank appropriate resources and retain filters", () => {
  for (const [query, id] of [
    ["WIC food", "indiana-wic"], ["feeding America", "food-bank"], ["bay tibebe a manje", "feeding-support"],
    ["self-harm", "call-text-988"], ["I feel overwhelmed and need a ride in a crisis", "call-text-988"],
    ["I am a dad and I feel overwhelmed", "partner-mental-health"], ["I am hungry", "food-bank"],
    ["ride", "indiana-transport"], ["ride to an appointment", "indiana-transport"], ["I need a ride", "indiana-transport"],
    ["We need a ride to the doctor", "indiana-transport"], ["groceries", "food-bank"], ["I need help with food", "food-bank"],
    ["help for dads", "dad-support"], ["I feel overwhelmed", "partner-mental-health"], ["necesito transporte", "indiana-transport"],
    ["necesito comida", "food-bank"], ["ayuda para padres", "dad-support"], ["besoin de transport", "indiana-transport"],
    ["besoin de nourriture", "food-bank"], ["aide pour les peres", "dad-support"], ["mwen bezwen woulib", "indiana-transport"],
    ["mwen bezwen manje", "food-bank"], ["ede papa", "dad-support"], ["wic", "indiana-wic"], ["feeding", "feeding-support"],
  ]) assert.equal(searchResources(resourceSections, { query })[0]?.resource.id, id, query);
  for (const query of ["twice", "pride", "unrelatedxyz"]) assert.deepEqual(searchResources(resourceSections, {query}), []);
  assert.equal(searchResources(resourceSections, {query: "ride", region: "United States"}).length, 0);
  assert.equal(searchResources(resourceSections, {query: "ride", need: "mental-health"}).length, 0);
  assert.equal(searchResources(resourceSections, {query: "ride", contact: "call"}).length, 0);
  assert.equal(searchResources(resourceSections, {query: "ride", region: "Indiana", need: "practical-support", contact: "external"})[0]?.resource.id, "indiana-transport");
  const mixed = searchResources(resourceSections, {query: "bleeding and need a ride"});
  assert.equal(mixed[0]?.section.id, "urgent-help");
  assert.ok(mixed.some(({resource}) => resource.id === "indiana-transport"));
  for (const query of ["sangrado y transporte", "saignement et transport", "senyen ak woulib"]) {
    assert.equal(searchResources(resourceSections, {query})[0]?.section.id, "urgent-help", query);
  }
});

test("translated search indexes translated copy and English fallback", () => {
  for (const translated of ["alimentation", "alimentación", "manje"]) {
    const translateText = value => value === resourceSections[0].resources[0].title ? translated : value;
    assert.ok(searchResources(resourceSections, {query: translated, translateText}).length);
  }
});

test("search is local, bounded, accessible and progressively disclosed", () => {
  const source = readFileSync(new URL("../components/ResourceSearch.jsx", import.meta.url), "utf8");
  assert.match(source, /maxLength=\{160\}/);
  assert.match(source, /aria-live="polite"/);
  assert.match(source, /results\.slice\(0, 4\)/);
  assert.match(source, /<details>/);
  assert.doesNotMatch(source, /fetch\(|localStorage|sessionStorage|sendBeacon|URLSearchParams/);
});

test("Phase 5 evidence preserves survey limitations and complete translations", () => {
  const catalog = JSON.parse(readFileSync(new URL("../../language/support-translations.json", import.meta.url), "utf8"));
  const evidence = maternalHealthHighlights.filter(item => ["national-unspoken-concerns", "national-care-discrimination"].includes(item.id));
  assert.equal(evidence.length, 2);
  for (const item of evidence) {
    assert.equal(item.source.href, "https://www.cdc.gov/mmwr/volumes/72/wr/mm7235e1.htm");
    assert.match(item.scope, /April 2023 survey/);
    assert.match(item.limitation, /not nationally representative/);
    for (const lang of ["es", "fr", "ht"]) for (const text of [item.title, item.scope, item.unit, item.detail, item.supportAction, item.limitation, item.source.label]) {
      assert.ok(catalog[lang][text]?.trim(), `${lang}: ${text}`);
    }
  }
  for (const lang of ["es", "fr", "ht"]) for (const text of ["Search resources", "Clear search", "Refine results", "Search results", "Understand this finding", "One next step"]) assert.ok(catalog[lang][text]);
});
