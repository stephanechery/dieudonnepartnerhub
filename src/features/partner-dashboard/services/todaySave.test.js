import assert from "node:assert/strict";
import { createServer as createHttpServer } from "node:http";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { buildTodaySupportSelection } from "../data/todaySupport.js";

test("Today requires a current, matching remote acknowledgement before caching", async (t) => {
  const server = await createServer({
    root: fileURLToPath(new URL("../../../../", import.meta.url)),
    configFile: false, envFile: false, appType: "custom",
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify("https://fixture.invalid"),
      "import.meta.env.VITE_SUPABASE_ANON_KEY": JSON.stringify("fixture"),
    },
    plugins: [{
      name: "local-today-fixture",
      transform(_, id) {
        if (id.endsWith("/services/authService.js")) return `
          export const isSupabaseAuthEnabled = () => true;
          export const getCurrentAccessToken = () => window.fixture;
        `;
      },
    }],
    server: { middlewareMode: true, hmr: { server: createHttpServer() }, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { saveProfile } = await server.ssrLoadModule("/src/features/partner-dashboard/services/profileService.js");
  const profile = {
    uid: "fictional", provider: "google", todaySupport: buildTodaySupportSelection({ contextId: "feeding" }),
  };
  let cached;
  const originalWindow = globalThis.window;
  t.after(() => {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  });
  globalThis.window = { localStorage: {
    getItem: () => cached,
    setItem: (_, value) => { cached = value; },
  } };
  const request = t.mock.method(globalThis, "fetch", async () => { throw new Error("offline"); });
  const save = (accept = () => true) => saveProfile(profile, accept, { confirmToday: true });
  await assert.rejects(save(), /not confirmed/);
  assert.equal(request.mock.callCount(), 0);
  window.fixture = "fixture";
  await assert.rejects(save(), /offline/);
  assert.equal(cached, undefined);
  const row = { uid: profile.uid, profile_data: profile };
  for (const reply of [[], null, [null], [row, row], [{ ...row, uid: "other" }], [{ uid: profile.uid }],
    ...[{ uid: "other" }, { provider: "other" }, { todaySupport: null }].map(change =>
      [{ ...row, profile_data: { ...profile, ...change } }])]) {
    request.mock.mockImplementationOnce(async () => Response.json(reply));
    await assert.rejects(save(), /not confirmed/);
    assert.equal(cached, undefined);
  }
  request.mock.mockImplementationOnce(async () => Response.json([row], { status: 403 }));
  await assert.rejects(save(), /403/);
  assert.equal(cached, undefined);
  let current = true;
  request.mock.mockImplementationOnce(async () => { current = false; return Response.json([row]); });
  assert.equal(await save(() => current), null);
  assert.equal(cached, undefined);
  request.mock.mockImplementationOnce(async (url, options) => {
    assert.equal(new URL(url).hostname, "fixture.invalid");
    assert.equal(options.method, "POST");
    assert.equal(cached, undefined);
    return Response.json(JSON.parse(options.body));
  });
  const saved = await save();
  assert.deepEqual(saved.todaySupport, profile.todaySupport);
  assert.deepEqual(JSON.parse(cached)[profile.uid].todaySupport, profile.todaySupport);
  const count = request.mock.callCount();
  const demo = { ...profile, uid: "demo", provider: "demo-org" };
  await saveProfile(demo, () => true, { confirmToday: true });
  assert.equal(request.mock.callCount(), count);
  assert.equal(JSON.parse(cached).demo.uid, "demo");

  // Both the resource click and the destination route record events. Neither
  // should interrupt the guide when the browser refuses a storage operation.
  const { trackPartnerEvent } = await server.ssrLoadModule("/src/features/partner-dashboard/services/analyticsService.js");
  for (const denied of ["getItem", "setItem"]) {
    window.localStorage = { getItem: () => null, setItem() {}, [denied]() { throw new Error("storage full"); } };
    for (const name of ["today_support_resource_open", "guide_open"]) {
      assert.equal(trackPartnerEvent(name, { category: "urgent" }), undefined);
    }
  }
  assert.equal(request.mock.callCount(), count);
});
