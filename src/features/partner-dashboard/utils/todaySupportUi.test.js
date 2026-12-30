import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer as createHttpServer } from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { buildTodaySupportSelection } from "../data/todaySupport.js";

const dashboardRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readDashboardFile = (...parts) => readFile(path.join(dashboardRoot, ...parts), "utf8");

test("Today replaces the overview hero with the approved Situation Helper", async () => {
  const [overview, card] = await Promise.all([
    readDashboardFile("pages", "OverviewPage.jsx"),
    readDashboardFile("components", "TodaySupportCard.jsx"),
  ]);

  assert.match(overview, /<TodaySupportCard/);
  assert.doesNotMatch(overview, /A clear place to start today/);
  assert.match(card, /What kind of support is needed today\?/);
  assert.match(card, /No private notes or symptom details are collected\./);
  assert.match(card, /Change focus/);
  assert.match(card, /Mark done/);
  assert.match(card, /doneOnDay\(profile\?\.todaySupport, plan, today\)/);
  assert.match(card, /This guide does not replace emergency or medical care\./);
});

test("Today always opens the same eight cards, even after setup or a previously saved urgent plan", async (t) => {
  const server = await createServer({
    root: path.resolve(dashboardRoot, "../../.."),
    configFile: false, envFile: false,
    server: { middlewareMode: true, hmr: { server: createHttpServer() }, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: "custom",
  });
  t.after(() => server.close());
  const { default: Card } = await server.ssrLoadModule("/src/features/partner-dashboard/components/TodaySupportCard.jsx");
  const explicit = { todaySupport: buildTodaySupportSelection({ contextId: "appointment" }) };
  const resumed = renderToStaticMarkup(createElement(Card, { profile: explicit }));
  assert.match(resumed, /data-suggestion="appointment"/);
  assert.equal((resumed.match(/class="ph-topic-status">Continue</g) || []).length, 1);
  assert.equal((resumed.match(/data-support-topic=/g) || []).length, 8);
  assert.doesNotMatch(resumed, /data-today-action=|>Suggested</);
  for (const currentPlanId of [null, "urgent-warning-signs", "appointment-question-list"]) {
    const profile = { todaySupport: { currentPlanId }, onboarding: { status: "completed", stage: "pregnant", priorities: ["labor-prep"] } };
    const html = renderToStaticMarkup(createElement(Card, { profile }));
    assert.match(html, /data-suggestion="labor-prep"/);
    assert.match(html, /class="ph-urgent"/);
    assert.doesNotMatch(html, /data-today-action=|data-suggestion="urgent"/);
    assert.match(html, /What kind of support is needed today\?/);
    assert.match(html, />Urgent concern</);
    assert.match(html, /<img[^>]+src="\/assets\/today-support-family\.webp"[^>]*alt=""/);
    assert.deepEqual([...html.matchAll(/data-support-topic="([^"]+)"/g)].map(match => match[1]), [
      "prenatal", "appointment", "labor-prep", "postpartum", "feeding", "mood", "home-setup", "urgent",
    ]);
    assert.doesNotMatch(html, /Take the concern seriously|Change focus/);
  }
});

test("Today is a compact action dashboard without duplicate tab content", async () => {
  const overview = await readDashboardFile("pages", "OverviewPage.jsx");

  assert.match(overview, /learningHeadline\(metrics\)/);
  assert.match(overview, /onClick=\{onOpenTraining\}/);
  assert.match(overview, /onOpenLesson\(nextLesson\.moduleId, nextLesson\.lessonId\)/);
  assert.match(overview, /<PartnerPlatformDiscovery/);
  assert.match(overview, /tx\("Match mom with a doula"\)/);
  for (const duplicate of [
    "Organization or program",
    "Next Best Action",
    "Overall Progress",
    "Quiz Avg",
    "Recently Completed Lessons",
    "Module Progress",
    "Training Approach",
    "Interactive Guide Library",
    "Partner Video Hub",
  ]) {
    assert.doesNotMatch(overview, new RegExp(duplicate));
  }
  assert.doesNotMatch(overview, /<ModuleCard|partnerInteractiveGuides|onSaveProfileDetails/);
});

test("Today deep links use the existing Training, lesson, guide, and video routes", async () => {
  const router = await readDashboardFile("index.jsx");

  assert.match(router, /onOpenTraining=\{openTraining\}/);
  assert.match(router, /onOpenLesson=\{openLesson\}/);
  assert.match(router, /onOpenGuide=\{openGuide\}/);
  assert.match(router, /onOpenVideoHub=\{openVideoHub\}/);
  assert.match(router, /const openTraining = \(\) => navigate\(`\$\{BASE_PATH\}\/training`\)/);
});

test("Today persistence and analytics stay allowlisted and coarse", async () => {
  const [context, profileService, router] = await Promise.all([
    readDashboardFile("state", "PartnerDashboardContext.jsx"),
    readDashboardFile("services", "profileService.js"),
    readDashboardFile("index.jsx"),
  ]);

  assert.match(profileService, /todaySupport: normalizeTodaySupport\(profile\.todaySupport\)/);
  assert.match(context, /buildTodaySupportSelection\(\{ contextId, profile \}\)/);
  assert.match(context, /buildTodaySupportCompletion\(\{ profile, undo, completedAt: now\.toISOString\(\) \}\)/);
  assert.equal((context.match(/optimistic: false, confirmToday: true/g) || []).length, 2);
  assert.match(context, /trackPartnerEvent\(name, \{ uid: profile\.uid, email: profile\.email, category \}\)/);
  assert.match(context, /if \(saved && !undo\) recordTodayEvent\("today_support_completed", plan\.context\)/);
  assert.match(context, /if \(saved\) recordTodayEvent\("today_support_selected", contextId\)/);
  assert.doesNotMatch(context, /today_support_(?:selected|completed)[\s\S]{0,250}(?:notes|symptoms|phrase|action):/);
  assert.match(router, /onSelectTodayContext=\{saveTodaySupportContext\}/);
  assert.match(router, /onMarkTodayDone=\{markTodaySupportDone\}/);
  assert.match(router, /trackTodaySupportResourceClick\(plan\)/);
});

test("Today routing does not change the owner-only admin presentation gate", async () => {
  const router = await readDashboardFile("index.jsx");

  assert.match(router, /showAdminDashboard\s*=\s*isConfiguredOwnerUser\(authUser, profile\)/);
  assert.equal((router.match(/isConfiguredOwnerUser\(authUser, profile\)/g) || []).length, 1);
  assert.doesNotMatch(router, /todaySupport[\s\S]{0,120}owner-admin/);
});
