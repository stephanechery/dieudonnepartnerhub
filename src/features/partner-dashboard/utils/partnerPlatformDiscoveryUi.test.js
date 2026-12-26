import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");

test("Today keeps compact local search and sends maternal results to the dedicated route", () => {
  const overview = read("../pages/OverviewPage.jsx");
  const discovery = read("../components/PartnerPlatformDiscovery.jsx");

  assert.match(overview, /<PartnerPlatformDiscovery/);
  assert.match(overview, /onOpenLesson=\{onOpenLesson\}/);
  assert.match(overview, /onOpenGuide=\{onOpenGuide\}/);
  assert.match(overview, /onOpenVideoHub=\{onOpenVideoHub\}/);
  assert.match(overview, /onOpenMaternalData=\{onOpenMaternalData\}/);
  assert.doesNotMatch(discovery, /maternalHealthHighlights|Recent maternal health data/);
  assert.match(discovery, /result\.kind === "data"\) onOpenMaternalData\(result\.highlightId\)/);
});

test("discovery search is local, keyboard accessible, and does not persist queries", () => {
  const source = read("../components/PartnerPlatformDiscovery.jsx");
  assert.match(source, /type="search"/);
  assert.match(source, /<div className="relative">\s*<Search/);
  assert.match(source, /className="absolute right-\[6px\] top-1\/2 flex h-\[44px\] w-\[44px\] -translate-y-1\/2/);
  assert.match(source, /pl-\[48px\] pr-\[56px\]/);
  assert.match(source, /event\.key === "Escape"/);
  assert.match(source, /role="status"/);
  assert.match(source, /aria-live="polite"/);
  assert.match(source, /aria-pressed=\{activeFilter === filter\.id\}/);
  assert.match(source, /\[&::-webkit-search-cancel-button\]:appearance-none/);
  assert.match(source, /setShowAllResults\(false\)/);
  assert.match(source, /showAllResults \? results : results\.slice\(0, 4\)/);
  assert.match(source, /aria-expanded=\{showAllResults\}/);
  assert.match(source, /input\.current\?\.focus\(\)/);
  assert.match(source, /Show more results/);
  assert.doesNotMatch(source, /fetch\(|localStorage|sessionStorage|trackEvent|openai|gemini/i);
});

test("Ask Partner Hub is explicit, bounded, and leaves local search as the default", () => {
  const source = read("../components/PartnerPlatformDiscovery.jsx");
  const service = read("../services/askPartnerHubService.js");
  const route = read("../../../../api/ask-partner-hub.js");
  const server = read("../../../server/partnerHubAsk.js");

  assert.match(source, /onClick=\{handleAsk\}/);
  assert.match(source, /Ask Partner Hub/);
  assert.match(source, /getPartnerPlatformAskCandidateIds/);
  assert.doesNotMatch(source, /useEffect\([^)]*askPartnerHub/);
  assert.match(service, /candidateIds: candidateIds\.slice\(0, 8\)/);
  assert.match(service, /Authorization: `Bearer \$\{accessToken\}`/);
  assert.match(route, /partnerHubAskHandler/);
  assert.match(server, /PARTNER_HUB_OPENAI_API_KEY/);
  assert.doesNotMatch(server, /process\.env\.OPENAI_API_KEY/);
  assert.match(server, /store: false/);
  assert.match(server, /MAX_OUTPUT_TOKENS = 450/);
});

test("maternal data uses the latest verified national, access, and Indiana evidence", () => {
  const source = read("../data/maternalHealthData.js");
  const page = read("../pages/MaternalDataPage.jsx");

  for (const expected of [
    "17.9",
    "44.8 vs 14.2",
    "62.3",
    "34.6%",
    "2.4M + 149K",
    "≈3×",
    "+13%",
    "1 in 5",
    "21.9% vs 11.1%",
    "13% → 21%",
    "40% → 65%",
    "31.4",
    "16.1%",
  ]) {
    assert.match(source, new RegExp(expected.replace(/[+.*?^${}()|[\]\\]/g, "\\$&")));
  }

  assert.match(source, /2024 Nowhere to Go report/);
  assert.match(source, /2025 Annual Report/);
  assert.match(source, /2025 Indiana Report Card/);
  assert.match(page, /Access figures use the 2026 March of Dimes report/);
  assert.match(page, /should not be compared directly/);
  assert.match(page, /This platform does not diagnose/);
});

test("maternal data page uses accessible disclosure and compact responsive controls", () => {
  const page = read("../pages/MaternalDataPage.jsx");
  assert.match(page, /aria-expanded=\{expanded\}/);
  assert.match(page, /aria-controls=\{panelId\}/);
  assert.match(page, /aria-current=\{active \? "page" : undefined\}/);
  assert.match(page, /<details className="group rounded-2xl[\s\S]*?lg:hidden/);
  assert.match(page, /className="hidden grid-cols-3[\s\S]*?lg:grid/);
  assert.match(page, /sm:grid-cols-\[minmax\(0,1fr\)_minmax\(10rem,0.7fr\)_auto\]/);
  assert.match(page, /focus-visible:outline/);
  assert.match(page, /rel="noopener noreferrer"/);
  assert.doesNotMatch(page, /overflow-x-auto|snap-x|min-w-\[/);
});

test("discovery and maternal data follow the persisted Partner Platform theme selector", () => {
  const tailwind = read("../../../../tailwind.config.js");
  const page = read("../pages/MaternalDataPage.jsx");
  assert.match(tailwind, /darkMode:\s*\["selector", '\[data-theme="dark"\]'\]/);
  assert.match(page, /dark:bg-slate-800/);
  assert.match(page, /dark:border-slate-700/);
});
