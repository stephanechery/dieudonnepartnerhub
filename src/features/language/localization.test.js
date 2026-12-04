import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");
const parse = (path) => JSON.parse(read(path));

const catalogs = [
  parse("./main-guide-translations.json"),
  parse("./main-guide-spanish-translations.json"),
  parse("./learning-card-translations.json"),
  parse("./guide-chrome-translations.json"),
  parse("./partner-platform-translations.json"),
  parse("./partner-content-translations.json"),
  parse("./supplemental-translations.json"),
  parse("./discovery-translations.json"),
  parse("./resources-translations.json"),
  parse("./support-translations.json"),
];

const mergedCatalog = (locale) =>
  Object.assign({}, ...catalogs.map((catalog) => catalog[locale] || {}));

test("committed catalogs cover critical navigation and safety text", () => {
  for (const locale of ["es", "fr", "ht"]) {
    const catalog = mergedCatalog(locale);
    for (const source of [
      "Learning path",
      "Change",
      "Partner Platform",
      "Today",
      "Training",
      "Guides",
      "Videos",
      "More",
      "Resources",
      "Find the right next contact",
      "Urgent help",
      "Warning signs",
      "Mental health",
      "Practical support",
      "Benefits & planning",
      "Search Partner Platform",
      "Recent maternal health data",
      "National overview and disparities",
      "Indiana overview and disparities",
      "How to read these numbers",
      "Show more results",
      "Show fewer results",
      "Ask Partner Hub",
      "Thinking...",
      "Answer from Partner Hub",
      "Sources",
      "Do not include names, email addresses, phone numbers, or account details.",
      "Educational guidance only. Partner Hub does not diagnose.",
      "Ask Partner Hub is available after secure sign-in. Local search still works.",
      "Remove names or contact details, then ask again.",
      "Too many questions right now. Please wait and try again.",
      "Choose maternal data view",
      "Swipe for more",
      "Your impact",
      "What equipped partners can change",
      "Your support matters",
      "National data",
      "Indiana data",
      "What this means for your role",
      "Open only what you need.",
      "Expand all",
      "Collapse all",
      "Explore insights",
      "Hide insights",
      "Continue learning",
      "View Training",
      "Connect with hands-on birth or recovery support when your family needs more help.",
      "Urgent warning signs",
      "This platform does not diagnose. Contact the care team for concerning symptoms. Call emergency services for immediate danger.",
      "Do not wait with chest pain, trouble breathing, seizure, severe headache, vision changes, heavy bleeding, fainting, or thoughts of self-harm.",
    ]) {
      assert.ok(catalog[source], `${locale} is missing: ${source}`);
      assert.equal(typeof catalog[source], "string");
      assert.ok(catalog[source].trim().length > 0);
    }
  }
});

test("maternal data and discovery interface are translated in every supported language", () => {
  const discoverySource = read("../partner-dashboard/components/PartnerPlatformDiscovery.jsx");
  const maternalPageSource = read("../partner-dashboard/pages/MaternalDataPage.jsx");
  const dataSource = read("../partner-dashboard/data/maternalHealthData.js");
  const interfaceStrings = Array.from(
    `${discoverySource}\n${maternalPageSource}`.matchAll(/tx\("([^"]+)"\)/g),
    (match) => match[1]
  );
  const pageDataStrings = Array.from(
    maternalPageSource.matchAll(/(?:label|title|description):\s*"([^"]+)"/g),
    (match) => match[1]
  );
  const dataStrings = Array.from(
    dataSource.matchAll(/(?:scope|title|unit|detail|supportAction|label):\s*"([^"]+)"/g),
    (match) => match[1]
  );

  for (const locale of ["es", "fr", "ht"]) {
    const catalog = mergedCatalog(locale);
    for (const source of new Set([...interfaceStrings, ...pageDataStrings, ...dataStrings])) {
      assert.ok(catalog[source], `${locale} is missing maternal or discovery text: ${source}`);
    }
  }
});

test("Resources Dashboard interface and verified resource copy are translated in every supported language", () => {
  const resourcesPageSource = read("../partner-dashboard/pages/ResourcesDashboardPage.jsx");
  const resourcesDataSource = read("../partner-dashboard/data/resourcesDashboard.js");
  const interfaceStrings = Array.from(
    resourcesPageSource.matchAll(/tx\("([^"]+)"\)/g),
    (match) => match[1]
  );
  const dataStrings = Array.from(
    resourcesDataSource.matchAll(/(?:label|title|description):\s*"([^"]+)"/g),
    (match) => match[1]
  );

  for (const locale of ["es", "fr", "ht"]) {
    const catalog = mergedCatalog(locale);
    for (const source of new Set([...interfaceStrings, ...dataStrings])) {
      assert.ok(catalog[source], `${locale} is missing Resources Dashboard text: ${source}`);
    }
  }
});

test("language preference is durable and does not rely on runtime translation", () => {
  const appSource = read("../../App.jsx");
  const rootSource = read("../../RootApp.jsx");
  const boundarySource = read("./LocalizedDomBoundary.jsx");

  assert.match(appSource, /window\.localStorage\.setItem\(LANGUAGE_STORAGE_KEY/);
  assert.match(appSource, /document\.documentElement\.lang = nextLanguage/);
  assert.match(appSource, /const flushPendingTranslations = useCallback\(async \(\) => \{\}, \[\]\)/);
  assert.match(rootSource, /language=\{language\}/);
  assert.match(rootSource, /onLanguageChange=\{changeLanguage\}/);
  assert.match(boundarySource, /savedSource !== undefined && current !== source/);
  assert.match(boundarySource, /element\.setAttribute\(attribute, source\)/);
});

test("interactive guides share the selected site language", () => {
  const guidePage = read("../partner-dashboard/pages/InteractiveGuidesPage.jsx");
  const dashboardSource = read("../partner-dashboard/index.jsx");
  assert.match(dashboardSource, /<LocalizedDomBoundary key=\{language\}/);
  assert.match(guidePage, /language=\{language\}/);
  assert.match(guidePage, /onLanguageChange=\{onLanguageChange\}/);

  const guideNames = [
    "Anatomy",
    "Communication",
    "Complications",
    "Feeding",
    "Finance",
    "Labor",
    "MentalHealth",
    "Postpartum",
    "Trimester",
    "Village",
  ];
  for (const name of guideNames) {
    const source = read(`../partner-dashboard/interactive-guides/Partner${name}Guide.jsx`);
    assert.match(source, /language = "en"/);
    assert.match(source, /useEffect\(\(\) => setLang\(language\), \[language\]\)/);
    assert.match(source, ["Complications","Postpartum","Communication"].includes(name) ? /onChange=\{changeLanguage\}/ : /changeLanguage=\{changeLanguage\}/);
    assert.match(source, /data-no-translate="true"|<GuideReader /);
  }
});

test("every committed localization value is non-empty", () => {
  for (const catalog of catalogs) {
    for (const locale of ["es", "fr", "ht"]) {
      for (const [source, translated] of Object.entries(catalog[locale] || {})) {
        assert.ok(source.trim().length > 0, `${locale} has an empty source key`);
        assert.equal(typeof translated, "string");
        assert.ok(translated.trim().length > 0, `${locale} is blank for: ${source}`);
      }
    }
  }
});

test("new catalog values exclude known unsafe or misleading generated terms", () => {
  const combined = JSON.stringify(
    catalogs.flatMap((catalog) =>
      ["es", "fr", "ht"].flatMap((locale) => Object.values(catalog[locale] || {}))
    )
  );
  for (const unsafe of [
    "fecha de vencimiento",
    "eficiencia laboral",
    "mecánica laboral",
    "ti towo bèf",
    "Fèy cheat sipò travay",
    "panse sou tèt yo bezwen swen ijan",
  ]) {
    assert.doesNotMatch(combined, new RegExp(unsafe, "i"));
  }
});
