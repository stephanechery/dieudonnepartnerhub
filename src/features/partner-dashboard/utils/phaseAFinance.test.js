import assert from "node:assert/strict";
import test from "node:test";
import { createServer as http } from "node:http";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("Finance opens on actual costs and closes on a distinct next step in all languages", async t => {
  const server = await createServer({
    configFile: false, envFile: false, appType: "custom",
    server: { middlewareMode: true, hmr: { server: http() }, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { default: Guide } = await server.ssrLoadModule("/src/features/partner-dashboard/interactive-guides/PartnerFinanceGuide.jsx");
  for (const [language, prices, privacy, close] of [
    ["en", "sample U.S. prices", "out of shared notes", "one question to ask this week"],
    ["es", "precios", "No incluyan contraseñas", "esta semana"],
    ["fr", "prix", "hors des notes partagées", "cette semaine"],
    ["ht", "pri", "Pa mete modpas", "semèn sa a"],
  ]) {
    const render = activeSection => renderToStaticMarkup(createElement(Guide, { embedded: true, language, activeSection }));
    const costs = render(0);
    assert.ok(costs.includes(prices), language);
    assert.equal((costs.match(/aria-pressed=/g) || []).length, 2);
    assert.doesNotMatch(costs, /21,000|8-12 diapers/);
    assert.match(render(1), /dol.gov\/agencies\/whd\/fmla/);
    const insurance = render(4);
    assert.match(insurance, /60 (days|días|jours|jou).*30 (days|días|jours|jou)/);
    for (const label of ["CHIP", "SNAP", "WIC", "healthcare.gov", "dol.gov"]) assert.ok(insurance.includes(label));
    assert.ok(render(6).includes(privacy), language);
    assert.ok(render(7).includes(close), language);
    assert.doesNotMatch(render(7), /aria-pressed=/);
  }
});
