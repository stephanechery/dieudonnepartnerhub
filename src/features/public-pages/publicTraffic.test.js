import test from "node:test";
import assert from "node:assert/strict";
import { publicVisit } from "./publicTraffic.js";
import { PUBLIC_ORIGIN as origin, safeReferrer } from "./trafficScope.js";

const tick = () => new Promise(resolve => setImmediate(resolve));
function visit(path = "/", overrides = {}) {
  const document = Object.assign(new EventTarget(), { visibilityState: "visible", referrer: "" });
  const browser = {
    location: new URL(path, origin), document, navigator: {},
    localStorage: { getItem: () => null }, ...overrides,
  };
  const calls = [];
  const sdk = {
    inject: args => calls.push(args),
    pageview: event => calls.push(event),
  };
  const mount = publicVisit(browser, async () => {
    calls.push("load");
    return sdk;
  });
  return { browser, calls, mount };
}

test("only a visible, clean signed-out production entry can load the SDK", async () => {
  for (const path of [
    "/owner-admin", "/admin-dashboard", "/partner-dashboard", "/partner-dashboard/guides",
    "/partner-dashboard/resources", "/partner-dashboard/login", "/demo", "/partner-demo",
    "/privacy", "/unknown", "/organizations/private", "/partner-orgs-login", "/?query=private",
    "/?code=test", "/#access_token=test", "/partner-orgs?ref=ad", "/organizations#details",
    "http://www.dieudonnepartnerhub.org/", "https://dieudonnepartnerhub.org/",
    "https://preview.vercel.app/", "http://localhost:5173/",
  ]) {
    const v = visit(path);
    v.browser.location = new URL(origin);
    v.mount();
    await tick();
    assert.deepEqual(v.calls, [], path);
  }
  for (const overrides of [
    { navigator: { doNotTrack: "1" } }, { navigator: { msDoNotTrack: "1" } },
    { navigator: { globalPrivacyControl: true } }, { doNotTrack: "yes" },
    { get localStorage() { return { getItem() { throw Error("Storage blocked"); } }; } },
    ...["dph_session_v2", "dph_session_v1", "__va_attribution"].map(name =>
      ({ localStorage: { getItem(key) { return key === name ? "present" : null; } } })),
  ]) {
    const v = visit("/", overrides);
    v.mount();
    await tick();
    assert.deepEqual(v.calls, []);
  }
});

test("public aliases queue one normalized pageview; rerenders, automatic navigation and custom events are suppressed", async () => {
  for (const path of ["/", "/organizations", "/partner-orgs", "/organizations/", "/partner-orgs/"]) {
    const { mount, calls } = visit(path);
    mount()(); // development StrictMode cleanup
    const cleanup = mount();
    await tick();
    mount();
    await tick();
    const canonical = path === "/" ? path : "/organizations";
    assert.equal(calls.filter(call => call?.disableAutoTrack).length, 1);
    assert.deepEqual(calls.at(-1), { route: canonical, path });
    const { beforeSend } = calls.at(-2);
    assert.equal(beforeSend({ type: "event", url: origin + path }), null);
    assert.equal(beforeSend({ type: "pageview", url: origin + "/owner-admin" }), null);
    const event = { type: "pageview", url: origin + path, payload: "ignored" };
    assert.deepEqual(beforeSend(event), { type: "pageview", url: origin + canonical });
    assert.equal(beforeSend(event), null);
    cleanup();
  }
});

test("deferred loading and provider queue both re-check the page, visibility, session and consent", async () => {
  for (const change of [
    (b, stop) => stop(), b => { b.location = new URL("/partner-dashboard", origin); },
    b => { b.location.search = "?private"; }, b => { b.document.visibilityState = "hidden"; },
    b => { b.navigator.globalPrivacyControl = true; }, b => { b.localStorage.getItem = () => "demo"; },
    b => { b.document.referrer = origin + "/partner-dashboard"; },
  ]) {
    const first = visit();
    const stop = first.mount();
    change(first.browser, stop);
    await tick();
    assert.deepEqual(first.calls, ["load"]);
    const queued = visit();
    const cleanup = queued.mount();
    await tick();
    change(queued.browser, cleanup);
    assert.equal(queued.calls[1].beforeSend({ type: "pageview", url: origin + "/" }), null);
  }
  const hidden = visit();
  hidden.browser.document.visibilityState = "hidden";
  hidden.mount();
  await tick();
  assert.deepEqual(hidden.calls, []);
  hidden.browser.document.visibilityState = "visible";
  hidden.browser.document.dispatchEvent(new Event("visibilitychange"));
  await tick();
  assert.equal(hidden.calls.length, 3);
});

test("skip referrals with private paths, credentials, unrecognized hosts or search parameters", () => {
  for (const referrer of ["", origin + "/", origin + "/partner-orgs", "https://www.google.com/"]) {
    assert.equal(safeReferrer(referrer), true);
  }
  for (const referrer of ["bad", origin + "/owner-admin", origin + "/?query=x", "https://www.google.com/search?q=test",
    "https://id@www.google.com/", "https://www.google.com.evil.invalid/", "https://accounts.google.com/"]) {
    assert.equal(safeReferrer(referrer), false);
  }
});
