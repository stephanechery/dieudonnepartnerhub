import assert from "node:assert/strict";
import test from "node:test";
import config from "./vite.config.js";

test("lazy imports skip only the running app entry, retaining HTML and other dependencies", () => {
  const { rollupOptions, modulePreload } = config.build;
  const entry = rollupOptions.output.entryFileNames.replace("[hash]", "demo1234");
  const lazy = ["assets/index-other.js", "assets/Guide.js", "assets/Guide.css"];
  const dependencies = [lazy[0], entry, ...lazy.slice(1)];
  assert.deepEqual(modulePreload.resolveDependencies("Guide.js", dependencies, { hostType: "js" }), lazy);
  assert.deepEqual(modulePreload.resolveDependencies("index.html", dependencies, { hostType: "html" }), dependencies);
});
