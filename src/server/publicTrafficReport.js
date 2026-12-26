import { referralCategory } from "../features/public-pages/trafficScope.js";

const PROJECT = "prj_xeEKsbPdcRLKixzNnCDuic01gk18";
const FILTER = "environment eq 'production' and (requestPath eq '/' or requestPath eq '/organizations')";
const DAY = 86_400_000;
const FIRST_DAY = Date.UTC(2026, 11, 26); // Partner Hub Web Analytics activation, not backfilled
const stamp = ms => new Date(ms).toISOString().slice(0, 10);
const validCount = n => Number.isSafeInteger(n) && n >= 0;
const sum = rows => rows.reduce((n, row) => n + row.pageviews, 0);

function period(range, now) {
  const today = Math.floor(now / DAY) * DAY;
  const cutoff = new Date(today);
  // "All available" is bounded by the project's 12-month reporting window.
  cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
  const start = range === "all" ? cutoff.getTime() + DAY : today - (parseInt(range, 10) - 1) * DAY;
  return Math.max(FIRST_DAY, start);
}

function ranking(rows, category) {
  const counts = new Map();
  for (const row of rows) {
    const label = category(row);
    if (!label) return null;
    counts.set(label, (counts.get(label) || 0) + row.pageviews);
  }
  return Array.from(counts, ([label, views]) => ({ label, views }))
    .sort((a, b) => b.views - a.views);
}

function trend(rows, start, now) {
  // At most seven chronological buckets. Do not sum daily unique visitors.
  const days = Math.floor((now - start) / DAY) + 1;
  const size = Math.ceil(days / 7);
  const buckets = Array.from({ length: Math.ceil(days / size) }, (_, i) => ({
    start: stamp(start + i * size * DAY),
    end: stamp(Math.min(now, start + ((i + 1) * size - 1) * DAY)),
    views: 0,
  }));
  for (const row of rows) {
    const date = Date.parse(row.timestamp);
    const bucket = buckets[Math.floor((date - start) / (size * DAY))];
    if (!bucket || date > now) return null;
    bucket.views += row.pageviews;
  }
  return buckets;
}

export async function publicTrafficReport({ range, now, token, fetchImpl }) {
  const start = period(range, now);
  const since = new Date(start).toISOString();
  const until = new Date(now).toISOString();
  const signal = AbortSignal.timeout(6_000);

  async function query(by, from = since, to = until) {
    const url = new URL("https://api.vercel.com/v1/query/web-analytics/visits/aggregate");
    url.search = new URLSearchParams({ projectId: PROJECT, by, since: from, until: to, filter: FILTER, limit: "100" });
    const response = await fetchImpl(url, {
      headers: { Authorization: "Bearer " + token },
      redirect: "error", cache: "no-store", signal,
    });
    if (!response.ok) throw Error("Traffic unavailable");
    const { data } = await response.json();
    if (!Array.isArray(data) || data.some(row => !validCount(row?.pageviews))) throw Error("Invalid traffic");
    return data;
  }

  // The API caps results at 100 and rounds dates to the selected granularity.
  // Split long ranges at UTC day boundaries so no day is counted twice.
  async function days() {
    const batches = [];
    for (let from = start; from <= now; from += 100 * DAY) {
      const to = Math.min(from + 100 * DAY - 1, now);
      batches.push(query("day", new Date(from).toISOString(), new Date(to).toISOString()));
    }
    return (await Promise.all(batches)).flat();
  }

  // One production row provides the provider's whole-window visitor estimate.
  const [totals, daily, pages, sources] = await Promise.all([
    query("environment"), days().catch(() => null),
    query("requestPath").catch(() => null), query("referrerHostname").catch(() => null),
  ]);
  if (totals.length > 1 || (totals.length && totals[0].environment !== "production")) throw Error("Invalid scope");
  const { pageviews, visitors } = totals[0] ?? { pageviews: 0, visitors: 0 };
  if (!validCount(visitors) || visitors > pageviews ||
    (!pageviews && [daily, pages, sources].some(rows => rows && sum(rows)))) throw Error("Invalid total");

  // Independent queries can disagree during ingestion. Never invent the missing
  // values, return unrecognized paths, or expose raw referring domains.
  const complete = rows => rows && sum(rows) === pageviews;
  return {
    range, since, until, visitors, pageviews,
    trend: complete(daily) ? trend(daily, start, now) : null,
    pages: complete(pages) ? ranking(pages, row => {
      if (row.requestPath === "/") return "Home";
      if (row.requestPath === "/organizations") return "Organizations";
      return null;
    }) : null,
    referrals: complete(sources) ? ranking(sources, row => referralCategory(row.referrerHostname)) : null,
  };
}

export const isPartnerProject = projectId => projectId === PROJECT;
