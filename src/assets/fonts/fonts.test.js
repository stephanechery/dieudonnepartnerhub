import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const read = (relative) => readFile(new URL(relative, import.meta.url), "utf8");
const guideDir = "../../features/partner-dashboard/interactive-guides/";

test("site and guide fonts use licensed, same-origin WOFF2 assets", async () => {
  const css = await read("./fonts.css");
  const families = new Set();
  for (const [, face] of css.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
    const family = face.match(/font-family: '([^']+)'/)[1];
    const asset = face.match(/src: url\((\/fonts\/v1\/[\w-]+\.woff2)\) format\('woff2'\)/)[1];
    const file = await readFile(new URL(`../../../public${asset}`, import.meta.url));
    assert.equal(file.toString("ascii", 0, 4), "wOF2", asset);
    assert.match(face, /font-display: swap/);
    families.add(family);
  }
  assert.deepEqual([...families].sort(), ["DM Mono", "DM Sans", "Fraunces", "Manrope", "Outfit"]);
  for (const family of families) {
    const license = await read(`../../../public/font-licenses/${family.toLowerCase().replaceAll(" ", "")}.txt`);
    assert.match(license, /SIL OPEN FONT LICENSE/i);
  }
  const main = await read("../../index.css");
  assert.match(main, /@import "\.\/assets\/fonts\/fonts.css"/);
  const guides = await readdir(new URL(guideDir, import.meta.url));
  for (const source of [main, css, ...await Promise.all(guides.filter(f => f.endsWith(".jsx")).map(f => read(guideDir + f)))]) {
    assert.doesNotMatch(source, /fonts\.(googleapis|gstatic)\.com/);
  }
});
