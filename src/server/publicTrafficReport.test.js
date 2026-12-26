import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createOwnerTrafficHandler } from "../../api/owner-traffic.js";
import { PUBLIC_ORIGIN } from "../features/public-pages/trafficScope.js";
import { isOwnerEmail } from "../features/partner-dashboard/utils/ownerEmail.js";

const example = { id: "fixture", email: "owner@example.invalid", email_confirmed_at: "2026-11-03T12:00:00Z" };
const today = "2027-01-20T15:00:00.000Z";
const env = {
  VITE_ADMIN_EMAILS: "Owner@example.invalid",
  VITE_SUPABASE_URL: "https://partnerhub-test.supabase.co",
  VITE_SUPABASE_ANON_KEY: "fixture-public",
  PARTNER_HUB_ANALYTICS_TOKEN: "test-only",
  VERCEL_ENV: "production",
  VERCEL_PROJECT_ID: "prj_xeEKsbPdcRLKixzNnCDuic01gk18",
};
const data = {
  environment: [{ environment: "production", visitors: 3, pageviews: 8 }],
  requestPath: [{ requestPath: "/", pageviews: 2 }, { requestPath: "/organizations", pageviews: 6 }],
  day: [
    { timestamp: "2027-01-20T00:00:00.000Z", pageviews: 5, visitors: 3 },
    { timestamp: "2027-01-14T00:00:00.000Z", pageviews: 3, visitors: 2 },
  ],
  referrerHostname: [
    { referrerHostname: "www.google.com", pageviews: 3 },
    { referrerHostname: "www.bing.com", pageviews: 1 },
    { referrerHostname: "redact-this.invalid", pageviews: 1 },
    { referrerHostname: null, pageviews: 3 },
  ],
};

async function run({ query = { range: "7d" }, method = "GET", headers, config, user = example,
  userStatus = 200, rows = data, now = today } = {}) {
  const requests = [];
  const fetchImpl = async (url, init) => {
    const target = new URL(url);
    requests.push({ target, init });
    assert.equal(init.redirect, "error");
    assert.equal(init.cache, "no-store");
    if (target.origin === env.VITE_SUPABASE_URL) {
      assert.equal(target.pathname, "/auth/v1/user");
      assert.equal(init.headers.Authorization, "Bearer fixture-user");
      assert.equal(init.headers.apikey, env.VITE_SUPABASE_ANON_KEY);
      return Response.json(user, { status: userStatus });
    }
    assert.equal(target.origin + target.pathname, "https://api.vercel.com/v1/query/web-analytics/visits/aggregate");
    assert.deepEqual(init.headers, { Authorization: "Bearer test-only" });
    const result = rows[target.searchParams.get("by")];
    if (result === false) return new Response("Provider internals", { status: 503 });
    return Response.json({ data: result });
  };
  const handler = createOwnerTrafficHandler({ env: { ...env, ...config }, fetchImpl, now: () => Date.parse(now) });
  const response = {
    headers: {}, setHeader(k, v) { this.headers[k] = v; },
    status(s) { this.code = s; return this; }, json(body) { this.body = body; },
  };
  await handler({ query, method, headers: { host: new URL(PUBLIC_ORIGIN).host, authorization: "Bearer fixture-user",
    "sec-fetch-site": "same-origin", ...headers } }, response);
  assert.equal(response.headers["Cache-Control"], "private, no-store");
  assert.doesNotMatch(JSON.stringify(response.body), /fixture|example.invalid|test-only|redact-this|provider internals/i);
  return { status: response.code, body: response.body, requests };
}

test("method, origin, deployment, authorization and strict range guards run before any upstream request", async () => {
  for (const [input, expected] of [
    [{ method: "POST" }, 405], [{ headers: { authorization: "" } }, 401],
    [{ headers: { authorization: ["Bearer fixture-user"] } }, 401],
    [{ headers: { origin: "https://external.invalid" } }, 403],
    [{ headers: { host: "preview.vercel.app" } }, 403],
    [{ headers: { "sec-fetch-site": "cross-site" } }, 403],
    [{ config: { VERCEL_ENV: undefined } }, 403], [{ config: { VERCEL_PROJECT_ID: undefined } }, 403],
    [{ config: { VERCEL_ENV: "preview" } }, 403], [{ config: { VERCEL_PROJECT_ID: "other" } }, 403],
    [{ config: { VITE_SUPABASE_URL: "http://wrong.invalid" } }, 503],
    [{ query: { range: ["7d", "all"] } }, 400], [{ query: { range: "365d" } }, 400],
    [{ query: { range: "7d", by: "userId" } }, 400], [{ query: {} }, 400],
  ]) {
    const result = await run(input);
    assert.equal(result.status, expected);
    assert.equal(result.requests.length, 0);
  }
});

test("only verified owner email can request reporting, never demo, roles or editable metadata", async () => {
  for (const user of [
    { ...example, email_confirmed_at: null }, { ...example, is_anonymous: true }, { ...example, id: "" },
    { ...example, email: "demo@example.invalid", role: "admin", user_metadata: { role: "owner", email: example.email } },
  ]) {
    const result = await run({ user });
    assert.equal(result.status, 403);
    assert.equal(result.requests.length, 1);
  }
  for (const userStatus of [401, 503]) {
    const result = await run({ userStatus });
    assert.equal(result.status, userStatus);
    assert.equal(result.requests.length, 1);
  }
  const unset = await run({ config: { PARTNER_HUB_ANALYTICS_TOKEN: "" } });
  assert.equal(unset.status, 200);
  assert.equal(unset.body.code, "report_not_configured");
  assert.equal(unset.requests.length, 1);
});

test("the app, owner report and profile policy agree on the two intended owner addresses", async () => {
  const schema = readFileSync(new URL("../../supabase/schema.sql", import.meta.url), "utf8");
  const policy = schema.match(/create policy "partner_profiles_select_owner_admin"[^;]+;/)?.[0] || "";
  const owners = [...policy.matchAll(/'([^'\s]+@[^'\s]+)'/g)].map(match => match[1]);
  assert.deepEqual(owners.map(email => email.split("@")[1]).sort(), ["dieudonnefoundation.org", "gmail.com"]);
  const config = { VITE_ADMIN_EMAILS: "" };
  for (const owner of owners) {
    const email = owner.toUpperCase();
    assert.equal(isOwnerEmail(email), true);
    const result = await run({ config, user: { ...example, email } });
    assert.equal(result.status, 200);
    assert.equal(result.body.pageviews, 8);
  }
  const owner = owners.find(email => email.endsWith("@dieudonnefoundation.org"));
  const removed = owner.replace("foundation", "foudation");
  for (const email of [removed, removed.toUpperCase(), "other@dieudonnefoundation.org"]) {
    assert.equal(isOwnerEmail(email), false);
    const result = await run({ config, user: { ...example, email } });
    assert.equal(result.status, 403);
    assert.equal(result.requests.length, 1);
  }
});

test("filtered, bounded production reporting preserves one visitor estimate across days and groups sources safely", async () => {
  for (const [range, since] of Object.entries({ "7d": "2027-01-14", "14d": "2027-01-07",
    "30d": "2026-12-26", all: "2026-12-26" })) {
    const { status, body, requests } = await run({ query: { range } });
    assert.equal(status, 200);
    assert.equal(requests.length, 5);
    for (const { target: { searchParams: params } } of requests.slice(1)) {
      assert.equal(params.get("projectId"), "prj_xeEKsbPdcRLKixzNnCDuic01gk18");
      assert.equal(params.get("since"), since + "T00:00:00.000Z");
      assert.equal(params.get("until"), today);
      assert.equal(params.get("filter"), "environment eq 'production' and (requestPath eq '/' or requestPath eq '/organizations')");
    }
    assert.equal(body.visitors, 3);
    assert.equal(body.pageviews, 8);
    assert.equal(body.pages[0].label, "Organizations");
    assert.deepEqual(body.referrals.map(o => o.label), ["Search", "Direct or unknown", "Other"]);
    assert.equal(body.referrals[0].views, 4);
    assert.ok(body.trend.length <= 7);
    assert.equal(body.trend.reduce((n, day) => n + day.views, 0), 8);
    if (range === "7d") assert.deepEqual(body.trend.map(row => row.views), [3, 0, 0, 0, 0, 0, 5]);
  }
});

test("failures are not zeros, unexpected paths never surface, and empty production traffic is distinct", async () => {
  const partial = await run({ rows: { ...data, requestPath: [{ requestPath: "/owner-admin", pageviews: 8 }],
    referrerHostname: false, day: [data.day[0]] } });
  assert.equal(partial.status, 200);
  assert.equal(partial.body.pageviews, 8);
  for (const field of ["pages", "trend", "referrals"]) assert.equal(partial.body[field], null);
  for (const invalid of [false, null, [], [{}], [{ environment: "preview", visitors: 2, pageviews: 3 }],
    [{ environment: "production", visitors: -1, pageviews: 1 }]]) {
    assert.equal((await run({ rows: { ...data, environment: invalid } })).status, 503);
  }
  const rows = Object.fromEntries(Object.keys(data).map(key => [key, []]));
  const empty = await run({ rows, query: { range: "all" }, now: "2028-03-01T02:00:00.000Z" });
  assert.equal(empty.status, 200);
  assert.equal(empty.body.pageviews, 0);
  assert.equal(empty.body.since, "2027-03-02T00:00:00.000Z");
  const daily = empty.requests.map(r => r.target.searchParams).filter(p => p.get("by") === "day");
  assert.equal(daily.length, 4);
  for (const [index, params] of daily.entries()) {
    const last = index === 0 ? Date.parse(empty.body.since) - 1 : Date.parse(daily[index - 1].get("until"));
    assert.equal(Date.parse(params.get("since")), last + 1);
    assert.ok(Date.parse(params.get("until")) - last <= 100 * 86_400_000);
    assert.equal(params.get("limit"), "100");
  }
  assert.equal(daily.at(-1).get("until"), empty.body.until);
});
