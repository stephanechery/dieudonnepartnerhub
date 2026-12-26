import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { partnerInteractiveGuides as catalog } from "../data/interactiveGuides.js";
import { todaySupportPlans } from "../data/todaySupport.js";
import { resourceSections } from "../data/resourcesDashboard.js";
import { connectionsFor, guideHref, practice, resourceLink, trainingChapters } from "../data/partnerConnections.js";
import { guideBookmarks, getGuideProgressStorageKey, writeGuideRecord } from "./guideProgress.js";
import { weeklyTopics, readTopic, saveTopic, weeklyAction } from "./weeklySupport.js";

function memory() {
  const values = new Map();
  return {
    values, getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
}

test("all eight Today situations and three training modules open real chapters", () => {
  assert.deepEqual(todaySupportPlans.map(plan => plan.resource.sectionId), [
    "why-you-matter", "navigating-appointments", "physical-support", "protecting-her-sleep",
    "your-role-at-every-feeding", "supporting-each-other", "building-the-postpartum-village", "when-it-gets-hard",
  ]);
  for (const { resource: { guideId, sectionId } } of todaySupportPlans) {
    assert.ok(catalog.find(item => item.id === guideId)?.sectionIds.includes(sectionId));
    assert.equal(guideHref(guideId, sectionId), "/partner-dashboard/guides/" + guideId + "/" + sectionId);
  }
  for (const id of ["prenatal", "labor", "postpartum"]) {
    assert.ok(todaySupportPlans.find(plan => plan.context === trainingChapters[id] && !plan.urgent));
  }
});

test("all 80 chapters have real contact destinations, no routine prompts at urgent help or loss", () => {
  const targets = resourceSections.flatMap(group => group.resources.map(item =>
    "/partner-dashboard/resources/" + group.id + "?resource=" + item.id));
  const seen = [];
  for (const guide of catalog) {
    for (const section of guide.sectionIds) {
      const { contact, pathway } = connectionsFor(guide.id, section);
      assert.ok(targets.includes(contact.href));
      if (["pregnancy-loss", "when-it-gets-hard", "when-to-get-help", "postpartum-mood"].includes(section)) {
        assert.equal(pathway, undefined);
        assert.equal(practice[section], undefined);
      }
      if (section === "pregnancy-loss") assert.match(contact.href, /loss-grief$/);
      if (practice[section]) seen.push(section);
    }
  }
  assert.equal(seen.length, 7);
  assert.equal(resourceLink("javascript:invalid"), null);
});

test("weekly suggestions are opt-in, rotate on the local Monday and never select urgent care", () => {
  const storage = memory();
  assert.equal(readTopic("learner", storage), "");
  assert.equal(weeklyAction(""), null);
  assert.equal(saveTopic("learner", "owner", storage), false);
  assert.equal(weeklyAction("__proto__"), null);
  for (const { id } of weeklyTopics) {
    const before = weeklyAction(id, new Date(2026, 2, 8, 23, 55));
    const after = weeklyAction(id, new Date(2026, 2, 9, 0, 5));
    assert.notEqual(before.context, after.context);
    assert.equal(before.context, weeklyAction(id, new Date(2026, 2, 2)).context);
    assert.equal(new Set([0, 1, 2, 3].map(i => {
      const action = weeklyAction(id, new Date(2026, 2, 9 + 7*i));
      assert.ok(!action.urgent);
      return action.id;
    })).size, 4);
    assert.equal(saveTopic("demo", id, storage), true);
    assert.equal(readTopic("demo", storage), id);
    assert.equal(readTopic("learner", storage), "");
    assert.deepEqual([...storage.values.values()], [id]);
  }
  assert.equal(saveTopic("demo", "", storage), true);
  assert.equal(storage.values.size, 0);
  const unavailable = { getItem() { throw Error(); }, setItem() { throw Error(); } };
  assert.equal(readTopic("demo", unavailable), "");
  assert.equal(saveTopic("demo", "pregnancy", unavailable), false);
});

test("bookmarks preserve completion, ignore bad or duplicate IDs and keep demo history out of learner views", () => {
  const storage = memory();
  const [a, b] = catalog;
  storage.setItem(getGuideProgressStorageKey("demo"), JSON.stringify({ guides: {
    unknown: { lastSection: "whatever" },
    [a.id]: { completed: [a.sectionIds[2], a.sectionIds[2], "bad"], lastSection: "invalid" },
    [b.id]: { completed: ["bad"], lastSection: "invalid" },
  } }));
  assert.deepEqual(guideBookmarks("demo", catalog, storage), [
    { guide: a, lastSection: a.sectionIds[0], position: 1, completed: 1 },
  ]);
  writeGuideRecord("demo", b.id, { lastSection: b.sectionIds[7], completed: [] }, storage);
  assert.deepEqual(guideBookmarks("demo", catalog, storage).map(b => [b.position, b.completed]), [[8, 0], [1, 1]]);
  writeGuideRecord("demo", a.id, { lastSection: a.sectionIds[3], completed: a.sectionIds }, storage);
  assert.deepEqual(guideBookmarks("demo", catalog, storage).map(b => [b.position, b.completed]), [[4, 8], [8, 0]]);
  assert.deepEqual(guideBookmarks("learner", catalog, storage), []);
});

test("failed saves report a problem while preserving the in-memory section and completion", () => {
  const results = [];
  const record = { lastSection: "two", completed: ["one"] };
  const storage = { getItem: () => null, setItem: () => { throw new Error("quota"); } };
  assert.deepEqual(writeGuideRecord("learner", "example", record, storage, ok => results.push(ok)), record);
  storage.setItem = () => {};
  writeGuideRecord("learner", "example", record, storage, ok => results.push(ok));
  assert.deepEqual(results, [false, true]);
});

test("new actions, practice, saved items and weekly settings have all three translations", () => {
  const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
  const packs = ["partner-content", "resources", "partner-platform", "guide-chrome", "support"].map(name =>
    JSON.parse(read("../../language/" + name + "-translations.json")));
  const copy = [
    ...Object.values(practice).flatMap(item => [item.scene, item.example]),
    ...todaySupportPlans.flatMap(item => [item.resource.label, item.title, item.action, item.watchPoint, item.phrase]),
    ...weeklyTopics.map(item => item.title),
    "Practice with a guide",
    "This browser couldn’t save your progress. You can keep reading, but new changes may be lost when you leave.",
    ...["WeeklySupport", "GuideConnections"].flatMap(name =>
      [...read("../components/" + name + ".jsx").matchAll(/(?:tx|translateText)\("([^"]+)"\)/g)].map(m => m[1])),
  ];
  for (const locale of ["es", "fr", "ht"]) {
    const catalog = Object.assign({}, ...packs.map(pack => pack[locale]));
    const missing = [...new Set(copy.filter(key => !catalog[key]?.trim()))];
    assert.deepEqual(missing, [], locale);
  }
});
