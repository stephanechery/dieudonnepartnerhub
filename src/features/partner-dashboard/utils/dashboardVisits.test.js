import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createVisitCache, dashboardDestination } from "./dashboardVisits.js";

test("Back restores one history entry without sharing state with a new visit or account", () => {
  const cache = createVisitCache();
  const first = cache.open("visit-1");
  first.values.set("resources.query", "WIC");
  cache.remember("visit-1", { values: first.values, focus: "wic", offset: 45, openDetails: [1] });
  assert.equal(cache.open("visit-2").returning, false);
  assert.equal(cache.open("visit-2").values.size, 0);
  assert.equal(createVisitCache().open("visit-1").values.size, 0);
  const back = cache.open("visit-1");
  assert.equal(back.returning, true);
  assert.equal(back.values.get("resources.query"), "WIC");
  assert.deepEqual([back.focus, back.offset, back.openDetails], ["wic", 45, [1]]);
  for (let i = 2; i <= 33; i++) cache.remember("visit-" + i, { values: new Map() });
  assert.equal(cache.open("visit-1").returning, false);
});

test("only unmodified same-origin dashboard links use the visit cache", () => {
  const origin = "https://example.test";
  function click(href, modifiers = {}, props = {}) {
    const url = new URL(href, origin);
    const link = Object.assign(url, { hasAttribute: () => false }, props);
    return dashboardDestination({ button: 0, target: { closest: () => link }, ...modifiers }, origin);
  }
  const route = "/partner-dashboard/resources/practical-support?resource=indiana-transport";
  for (const path of [route, "/partner-dashboard/guides/test/section", "/partner-dashboard/maternal-data/indiana?highlight=a#b"]) {
    assert.equal(click(path), path);
  }
  for (const href of ["https://outside.test" + route, "tel:211", "/owner-admin", "/partner-dashboard/resources-other", "/partner-dashboard/training"]) {
    assert.equal(click(href), null);
  }
  for (const key of ["defaultPrevented", "ctrlKey", "metaKey", "altKey", "shiftKey"]) {
    assert.equal(click(route, { [key]: true }), null);
  }
  assert.equal(click(route, { button: 1 }), null);
  assert.equal(click(route, {}, { target: "_blank" }), null);
  assert.equal(click(route, {}, { hasAttribute: name => name === "download" }), null);
});

test("an identity change removes the dashboard and prevents stale Ask submissions", () => {
  const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
  const owner = read("../hooks/useVisitOwner.js");
  const router = read("../index.jsx");
  const search = read("../components/PartnerPlatformDiscovery.jsx");
  for (const event of ["storage", "pageshow", "focus", "popstate", "visibilitychange"]) {
    assert.ok(owner.includes(`"${event}"`), event);
  }
  assert.match(owner, /current\.uid === user\.uid && current\.provider === user\.provider/);
  assert.match(owner, /if \(!matches\) setChanged\(true\)/);
  assert.match(router, /if \(sessionChanged\) \{\s+return \([\s\S]*?<DashboardVisits key=\{authUser\.uid\}/);
  assert.match(search, /getCurrentAccessToken\(\);\s+if \(!checkOwner\(\)\) return;[\s\S]*?await askPartnerHub/);
  assert.doesNotMatch(read("../components/DashboardVisits.jsx"), /localStorage|sessionStorage|indexedDB|fetch\(/);
});
