import assert from "node:assert/strict";
import test from "node:test";
import { createServer as createHttpServer } from "node:http";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

test("the scorecard does not equate a missing profile snapshot with no activity or abandonment", async t => {
  const { render, getAdminDashboardData } = await reportFixture(t);
  const data = getAdminDashboardData("7d");
  data.totals.lessonCompletions = 1;
  data.totals.videoHubViews = 1;
  data.dropOffs = [{ id: "lesson", value: 1, lessonTitle: "Example lesson" }];
  data.insights = [{
    title: "Reduce friction at the largest drop-off",
    signal: "Example lesson has the highest incomplete-start count.",
    action: "Review lesson timing.",
  }];
  const html = render(data);
  assert.match(html, /No saved module progress/);
  assert.match(html, /No ranked videos for this period/);
  assert.match(html, /Example lesson: 1 extra start in this browser/);
  assert.doesNotMatch(html, /No completed lessons yet|No video activity|incomplete-start count/);
});

test("filtering ranked videos matches title and topic, distinguishes no results, and retains the clear control", async t => {
  const { render, getAdminDashboardData } = await reportFixture(t);
  const data = getAdminDashboardData("7d");
  data.mostUsedVideos = [
    { id: "a", label: "Example preparation", category: "Visits", value: 1 },
    { id: "b", label: "Sample schedule", category: "Feeding", value: 3 },
  ];
  for (const query of ["  PreP ", "visits"]) {
    const html = render(data, { query });
    assert.match(html, /1 of 2 videos/);
    assert.match(html, /Example preparation/);
    assert.doesNotMatch(html, /Sample schedule/);
    assert.match(html, /Filter top videos by title or topic/);
    assert.match(html, /Clear/);
  }
  const miss = render(data, { query: "zzz" });
  assert.match(miss, /No videos match that filter/);
  assert.doesNotMatch(miss, /No ranked videos for this period/);
  const empty = render({ ...data, mostUsedVideos: [] }, { query: "zzz" });
  assert.match(empty, /No ranked videos for this period/);
  assert.match(empty, /Clear/);
});

async function reportFixture(t) {
  const server = await createServer({
    root: fileURLToPath(new URL("../../../", import.meta.url)), configFile: false, envFile: false,
    server: { middlewareMode: true, hmr: { server: createHttpServer() }, watch: null },
    optimizeDeps: { noDiscovery: true }, appType: "custom",
  });
  t.after(() => server.close());
  const { AdminReport } = await server.ssrLoadModule("/src/features/admin-dashboard/index.jsx");
  const { getAdminDashboardData } = await server.ssrLoadModule("/src/features/partner-dashboard/services/analyticsService.js");
  const render = (data, props) => renderToStaticMarkup(createElement(AdminReport, {
    data, range: data.range, query: "", darkMode: false, ...props,
  }));
  return { render, getAdminDashboardData };
}

test("owner report distinguishes unavailable traffic from zero learning activity", async t => {
  const { render, getAdminDashboardData } = await reportFixture(t);
  for (const darkMode of [true, false]) {
    const data = getAdminDashboardData("7d");
    const html = render(data, { darkMode });
    assert.match(html, /Not connected/);
    assert.match(html, /Partner profiles are not a visitor count/);
    assert.match(html, /No learning activity recorded/);
    assert.match(html, /No recommendations yet/);
    assert.match(html, /aria-pressed="true"[^>]*>7 days/);
    assert.match(html, /<details[^>]*><summary/);
    assert.match(html, /No saved module progress/);
    assert.doesNotMatch(html, /Weakest module|Last synced|No drop-off signal/);
  }
});

test("period controls report the visible snapshot during refresh without implying all profiles were active", async t => {
  const { render, getAdminDashboardData } = await reportFixture(t);
  for (const [range, label] of Object.entries({ "7d": "7 days", "14d": "14 days", "30d": "30 days", all: "All available" })) {
    const data = getAdminDashboardData(range);
    const html = render(data);
    assert.equal((html.match(/aria-pressed="true"/g) || []).length, 1);
    assert.match(html, new RegExp('aria-pressed="true"[^>]*>' + label));
    assert.match(html, /Profile totals are a snapshot/);
    if (range === "all") assert.doesNotMatch(html, /active in|all time/i);
  }
  const pending = render(getAdminDashboardData("7d"), { range: "30d", dataLoading: true });
  assert.match(pending, /Refreshing… Showing 7 days/);
  assert.match(pending, /aria-pressed="true"[^>]*>30 days/);
  assert.match(pending, /<button[^>]*disabled[^>]*report-refresh/);
});

test("activity exposes counts for all intervals, including repeated dates, on one shared scale", async t => {
  const { render, getAdminDashboardData } = await reportFixture(t);
  const data = getAdminDashboardData("all");
  data.trends = data.trends.map((row, i) => ({ ...row, label: "12/26", lessons: 2 * i, videos: 1, guides: 0 }));
  const html = render(data);
  assert.match(html, /<caption[^>]*>Recorded events in seven equal intervals/);
  assert.equal((html.match(/scope="col"/g) || []).length, 4);
  assert.equal((html.match(/scope="row"/g) || []).length, 7);
  assert.equal((html.match(/<td data-series=/g) || []).length, 21);
  assert.match(html, /Interval 7, starting <\/span>12\/26/);
  assert.match(html, /width:50%[^>]*><\/span><\/span>6</);
  assert.match(html, /width:100%[^>]*><\/span><\/span>12</);
  assert.match(html, /width:0%[^>]*><\/span><\/span>0</);
});
