import assert from "node:assert/strict";
import test from "node:test";
import { createServer as createHttpServer } from "node:http";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

test("owner report distinguishes unavailable traffic from zero learning activity", async t => {
  const server = await createServer({
    root: fileURLToPath(new URL("../../../", import.meta.url)), configFile: false, envFile: false,
    server: { middlewareMode: true, hmr: { server: createHttpServer() }, watch: null },
    optimizeDeps: { noDiscovery: true }, appType: "custom",
  });
  t.after(() => server.close());
  const { AdminReport } = await server.ssrLoadModule("/src/features/admin-dashboard/index.jsx");
  const { getAdminDashboardData } = await server.ssrLoadModule("/src/features/partner-dashboard/services/analyticsService.js");
  for (const darkMode of [true, false]) {
    const data = getAdminDashboardData("7d");
    const html = renderToStaticMarkup(createElement(AdminReport, { data, range: "7d", query: "", darkMode }));
    assert.match(html, /Not connected/);
    assert.match(html, /Partner profiles are not a visitor count/);
    assert.match(html, /No learning activity recorded/);
    assert.match(html, /No recommendations yet/);
    assert.match(html, /aria-pressed="true"[^>]*>7 days/);
    assert.match(html, /<details[^>]*><summary/);
  }
});
