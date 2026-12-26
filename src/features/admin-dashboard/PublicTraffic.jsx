import React from "react";
import { ChevronDown, ExternalLink, Globe2 } from "lucide-react";

const format = new Intl.NumberFormat();
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const checked = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
function period(start, end) {
  const from = new Date(start), to = new Date(end);
  return (from.getUTCFullYear() === to.getUTCFullYear() ? date : fullDate).formatRange(from, to);
}

function Breakdown({ title, rows }) {
  const scale = Math.max(1, ...(rows || []).map(row => row.views));
  return (
    <div>
      <h3>{title}</h3>
      {!rows?.length ? <p>Breakdown unavailable.</p> : (
        <dl className="traffic-bars" style={{ "--traffic-digits": format.format(scale).length + "ch" }}>
          {rows.map(row => (
            <div key={row.label || row.start}>
              <dt>{row.label || period(row.start, row.end)}</dt>
              <dd>
                <span className="report-track" aria-hidden="true">
                  <span style={{ width: (row.views / scale) * 100 + "%" }} />
                </span>
                <span>{format.format(row.views)}</span>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function TrafficNumbers({ report }) {
  const { pageviews, visitors, trend, pages, referrals } = report;
  return (
    <>
      <dl className="traffic-totals">
        <div><dt>Estimated visitors</dt><dd>{format.format(visitors)}</dd></div>
        <div><dt>Page views</dt><dd>{format.format(pageviews)}</dd></div>
      </dl>
      {pageviews === 0 ? <p>No public page views recorded for this period.</p> : (
        <details>
          <summary>View trend, pages and sources <ChevronDown aria-hidden="true" /></summary>
          <div className="traffic-breakdowns">
            <Breakdown title="Page views over time" rows={trend} />
            <Breakdown title="Views by page" rows={pages} />
            <Breakdown title="Views by source" rows={referrals} />
          </div>
          <p>Each group uses its own scale. The last interval ends at the time shown above.</p>
        </details>
      )}
      <p className="traffic-note">Visitors can count again after 24 hours. These estimates don’t measure partner accounts.</p>
    </>
  );
}

function statusText(status, report) {
  switch (status) {
    case "loading": return report ? "Refreshing traffic…" : "Loading traffic…";
    case "external": return "Traffic totals are available in Vercel. In-dashboard reporting isn’t connected yet.";
    case "unavailable": return "Traffic couldn’t load. Use Refresh to try again.";
    case "stale": return "Showing earlier traffic. Use Refresh to try again.";
    case "ready": return report.pages && report.trend && report.referrals ? "" : "Some breakdowns are unavailable.";
    default: return "Not connected. Partner profiles are not a visitor count.";
  }
}

export function PublicTraffic({ traffic = {} }) {
  const { status, report } = traffic;
  if (status === "restricted") return null;
  return (
    <section className="report-panel report-traffic" aria-labelledby="report-traffic-title">
      <div className="traffic-heading">
        <div>
          <p className="report-overline"><Globe2 aria-hidden="true" /> Public website</p>
          <h2 id="report-traffic-title">Site traffic</h2>
          <p className="report-meta">Home and Organizations only{report ? " · " + period(report.since, report.until) + " UTC" : ""}</p>
        </div>
        <a href="https://vercel.com/stephane-cherys-projects/dieudonnepartnerhub/analytics" target="_blank" rel="noopener noreferrer">
          Open Vercel Analytics <ExternalLink aria-hidden="true" />
        </a>
      </div>
      <p className="traffic-status" role="status">
        {statusText(status, report)}
        {report && <> <time dateTime={report.until}>Checked {checked.format(new Date(report.until))} UTC</time></>}
      </p>
      {report && <TrafficNumbers report={report} />}
    </section>
  );
}
