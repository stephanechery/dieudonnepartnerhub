import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const dashboardRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

const readDashboardFile = (...parts) =>
  readFile(path.join(dashboardRoot, ...parts), "utf8");

test("owner admin navigation stays behind the existing admin check", async () => {
  const [router, shell, videoHub, morePage] = await Promise.all([
    readDashboardFile("index.jsx"),
    readDashboardFile("components", "DashboardShell.jsx"),
    readDashboardFile("pages", "VideoHubPage.jsx"),
    readDashboardFile("pages", "MorePage.jsx"),
  ]);

  assert.match(
    router,
    /showAdminDashboard\s*=\s*isConfiguredOwnerUser\(authUser, profile\)/
  );
  assert.doesNotMatch(shell, /showAdminDashboard\s*&&/);
  assert.doesNotMatch(videoHub, /showAdminDashboard\s*&&/);
  assert.match(morePage, /showAdminDashboard\s*&&/);
  assert.equal((shell.match(/href="\/owner-admin"/g) || []).length, 0);
  assert.equal((videoHub.match(/href="\/owner-admin"/g) || []).length, 0);
  assert.equal((morePage.match(/href="\/owner-admin"/g) || []).length, 1);
  assert.doesNotMatch(videoHub, /<Settings\b/);
});

test("guide library and every interactive guide follow the Partner Platform theme", async () => {
  const library = await readDashboardFile("pages", "InteractiveGuidesPage.jsx");
  const guideNames = [
    "PartnerAnatomyGuide",
    "PartnerCommunicationGuide",
    "PartnerComplicationsGuide",
    "PartnerFeedingGuide",
    "PartnerFinanceGuide",
    "PartnerLaborGuide",
    "PartnerMentalHealthGuide",
    "PartnerPostpartumGuide",
    "PartnerTrimesterGuide",
    "PartnerVillageGuide",
  ];

  assert.match(library, /<GuideCard[\s\S]*?darkMode=\{darkMode\}/);
  assert.match(
    library,
    /<GuideShell[\s\S]*?darkMode=\{darkMode\}/
  );
  assert.match(
    library,
    /<GuideComponent[\s\S]*?darkMode=\{darkMode\}[\s\S]*?onToggleTheme=\{onToggleTheme\}/
  );

  for (const guideName of guideNames) {
    const source = await readDashboardFile(
      "interactive-guides",
      `${guideName}.jsx`
    );
    assert.match(source, /usePartnerGuideTheme\(darkMode,\s*onToggleTheme\)/);
    assert.doesNotMatch(source, /localStorage\.getItem\("dph-guide-theme"\)/);
  }
});

test("Video Hub receives the shared theme controls", async () => {
  const [router, videoHub] = await Promise.all([
    readDashboardFile("index.jsx"),
    readDashboardFile("pages", "VideoHubPage.jsx"),
  ]);

  assert.match(
    router,
    /<VideoHubPage[\s\S]*?darkMode=\{darkMode\}[\s\S]*?onToggleTheme=\{onToggleTheme\}/
  );
  assert.match(videoHub, /<ThemeToggle[\s\S]*?darkMode=\{darkMode\}/);
  assert.match(videoHub, /darkMode \? "bg-slate-900 text-slate-100" : "bg-slate-50 text-slate-900"/);
});

test("dark mode uses the lighter shared slate canvas and elevated surfaces", async () => {
  const [app, shell, desktopNav, publicStyles] = await Promise.all([
    readFile(path.join(dashboardRoot, "..", "..", "App.jsx"), "utf8"),
    readDashboardFile("components", "DashboardShell.jsx"),
    readDashboardFile("components", "DesktopPlatformNav.jsx"),
    readFile(path.join(dashboardRoot, "..", "..", "index.css"), "utf8"),
  ]);

  assert.match(app, /darkMode \? 'bg-slate-900' : 'bg-slate-50'/);
  assert.match(shell, /darkMode \? "bg-slate-900" : "bg-slate-50"/);
  assert.match(shell, /border-slate-700 bg-slate-800\/94/);
  assert.match(desktopNav, /border-slate-700 bg-slate-900 text-slate-100/);
  assert.match(publicStyles, /\.public-page-dark \{\s*background: #0f172a;/);
  assert.match(publicStyles, /background: rgba\(30, 41, 59, 0\.9\)/);
});

test("compact Today surfaces preserve explicit light and dark theme pairs", async () => {
  const [overview, discovery, styles] = await Promise.all([
    readDashboardFile("pages", "OverviewPage.jsx"),
    readDashboardFile("components", "PartnerPlatformDiscovery.jsx"),
    readDashboardFile("components", "partnerEntry.css"),
  ]);

  assert.match(overview, /ph-learning" data-entry-theme=\{darkMode \? "dark" : "light"\}/);
  assert.match(styles, /\.ph-entry \{\s*--ph-paper: #fff;\s*--ph-ink: #101c34/);
  assert.match(styles, /data-entry-theme="dark"\] \{\s*--ph-paper: #0f172a;\s*--ph-ink: #f8fafc/);
  assert.match(overview, /darkMode \? "text-white" : "text-slate-950"/);
  assert.match(overview, /darkMode \? "text-slate-400" : "text-slate-600"/);
  assert.match(discovery, /dark:border-slate-700 dark:bg-slate-800\/90/);
  assert.match(discovery, /dark:from-slate-800 dark:via-slate-800 dark:to-cyan-900\/30/);
});

test("admin dashboard applies the selected range and reports persisted completions", async () => {
  const [admin, report, analytics] = await Promise.all([
    readFile(path.join(dashboardRoot, "..", "admin-dashboard", "index.jsx"), "utf8"),
    readFile(path.join(dashboardRoot, "..", "admin-dashboard", "AdminReport.jsx"), "utf8"),
    readDashboardFile("services", "analyticsService.js"),
  ]);

  assert.match(report, /\["7d", "14d", "30d", "all"\]/);
  assert.match(admin, /getAdminDashboardDataAsync\(range\)/);
  assert.match(report, /label="Lesson completions"/);
  assert.match(report, /value=\{formatNumber\(data\.totals\.lessonCompletions\)\}/);
  assert.match(analytics, /events: localEvents,/);
  assert.doesNotMatch(analytics, /events: localEvents\.length \? localEvents : makeMockEvents\(\)/);
});
