import React, { useRef } from "react";
import {
  ArrowLeft, BookOpenCheck, Building2, ChartNoAxesColumn, ChevronDown,
  ClipboardList, Globe2, GraduationCap, LibraryBig, Lightbulb,
  LogOut, Moon, RefreshCcw, Search, Sun, Users, Video, X,
} from "lucide-react";
import logo from "../../assets/Dieudonne_Dark_Logo.png";
import "./report.css";
const ranges = ["7d", "14d", "30d", "all"];
const rangeName = range => range === "all" ? "All available" : range.replace("d", " days");
const number = new Intl.NumberFormat();
const formatNumber = value => number.format(value ?? 0);
const unitFor = (value, unit) => value === 1 ? unit.replace(/s$/, "") : unit;
const count = (value, unit) => `${formatNumber(value)} ${unitFor(value, unit)}`;
const series = [
  { id: "lessons", label: "Lessons" },
  { id: "videos", label: "Videos" },
  { id: "guides", label: "Guides" },
];

function Metric({ icon: Icon, label, value, detail, tone }) {
  return (
    <div className="report-metric" data-tone={tone}>
      <dt><Icon aria-hidden="true" />{label}</dt>
      <dd><strong>{value}</strong><span>{detail}</span></dd>
    </div>
  );
}
function ReportHeader({ darkMode, setDarkMode, navigate, logout }) {
  return (
    <header className="report-header">
      <div className="report-brand">
        <img src={logo} alt="" />
        <div>
          <p className="report-overline">Dieudonne Partner Hub</p>
          <h1>Admin Dashboard</h1>
        </div>
      </div>
      <nav aria-label="Dashboard controls">
        <button type="button" onClick={() => navigate("/partner-dashboard")}>
          <ArrowLeft aria-hidden="true" /> Partner Hub
        </button>
        <button type="button" onClick={() => setDarkMode(current => !current)}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
          {darkMode ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          {darkMode ? "Light" : "Dark"} mode
        </button>
        <button type="button" onClick={logout} className="report-logout"><LogOut aria-hidden="true" /> Log out</button>
      </nav>
    </header>
  );
}

function Participation({ data, range, setRange, refresh, dataLoading }) {
  const { totals } = data;
  const updated = new Date(data.lastUpdatedAt);
  const allAvailable = data.range === "all";
  return (
    <section className="report-overview" aria-labelledby="report-participation">
      <div className="report-toolbar">
        <div>
          <h2 id="report-participation">Participation overview</h2>
          <p role="status" className="report-meta">
            {dataLoading ? `Refreshing… Showing ${rangeName(data.range).toLowerCase()}` : <>Updated <time dateTime={data.lastUpdatedAt}>
              {updated.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
            </time></>}
          </p>
        </div>
        <div className="report-controls">
          <button type="button" disabled={dataLoading} className="report-refresh" onClick={refresh}>
            <RefreshCcw aria-hidden="true" />Refresh
          </button>
          <fieldset>
            <legend className="sr-only">Activity period</legend>
            <div className="report-ranges">
              {ranges.map(item => (
                <button key={item} type="button" aria-pressed={range === item} onClick={() => setRange(item)}>
                  {rangeName(item)}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <dl className="report-metrics" aria-label="Participation metrics">
        <Metric icon={Users} label="Partner profiles" tone="cyan" value={formatNumber(totals.totalUsers)}
          detail={allAvailable ? "Available profiles" : formatNumber(totals.activeUsers) + " active in " + data.rangeLabel} />
        <Metric icon={Building2} label="Organizations" tone="violet" value={formatNumber(totals.organizationCount)}
          detail="Self-reported" />
        <Metric icon={BookOpenCheck} label="Lesson completions" tone="mint" value={formatNumber(data.totals.lessonCompletions)}
          detail={count(totals.quizCompletions, "quiz results")} />
        <Metric icon={LibraryBig} label="Guide opens" tone="cyan" value={formatNumber(totals.guideOpens)}
          detail="This browser" />
        <Metric icon={Video} label="Video hub opens" tone="violet" value={formatNumber(totals.videoHubViews)}
          detail={count(totals.videoViews, "video views") + " in this browser"} />
      </dl>
      <div className="report-scope">
        <p>Guide and video opens come from this browser. Profile totals are a snapshot.</p>
        <details>
          <summary>How counts work <ChevronDown aria-hidden="true" /></summary>
          <p>Profiles may come from this device when shared profiles are unavailable. The period applies to activity, not the number of profiles or organizations.</p>
          <p>Completion and quiz totals use saved profile records. If a total is zero, the report uses matching activity for the period instead. Quiz results do not indicate passing scores.</p>
          <p>“All available” includes only retained records. These counts do not measure website visitors.</p>
        </details>
      </div>
    </section>
  );
}

function Activity({ data }) {
  const peak = Math.max(0, ...data.trends.flatMap(row => series.map(({ id }) => row[id])));
  const all = data.range === "all";
  return (
    <figure className="report-panel report-activity" aria-labelledby="report-activity-title">
      <figcaption>
        <p className="report-overline"><ChartNoAxesColumn aria-hidden="true" />{all ? "All available activity" : "Last " + rangeName(data.range)}</p>
        <h2 id="report-activity-title">Learning activity</h2>
        <p className="report-meta">{count(data.totals.lessonStarts, "lesson starts")} in this browser. Completions can also come from recent profile activity.</p>
      </figcaption>
      {peak ? (
        <table className="report-matrix" style={{ "--count-width": `${Math.max(2, formatNumber(peak).length)}ch` }}>
          <caption className="sr-only">Recorded events in seven equal intervals. Dates show interval starts.</caption>
          <thead><tr>
            <th scope="col">From</th>
            {series.map(s => <th key={s.id} scope="col">{s.label}</th>)}
          </tr></thead>
          <tbody>
            {data.trends.map((row, index) => (
              <tr key={row.key}>
                <th scope="row"><span className="sr-only">Interval {index + 1}, starting </span>{row.label}</th>
                {series.map(({ id, label }) => (
                  <td key={id} data-series={id}>
                    <div>
                      <span className="report-cell-label" aria-hidden="true">{label}</span>
                      <span className="report-track" aria-hidden="true"><span style={{ width: (100 * row[id] / peak) + "%" }} /></span>
                      {formatNumber(row[id])}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className="report-empty">No learning activity recorded for this period.</p>}
      {peak > 0 && <p className="report-meta">Seven equal intervals, labeled by start date. Videos include opens, views, saves and watch-later actions. Guides count opens.</p>}
    </figure>
  );
}

// Show the signal and its optional suggestion separately. Nothing is a task.
function Suggestions({ items, largestGap }) {
  const suggestions = items.map(item =>
    item.title === "Reduce friction at the largest drop-off" && largestGap
      ? {
          ...item,
          title: "More starts than completions",
          signal: `${largestGap.lessonTitle}: ${count(largestGap.value, "extra starts")} in this browser.`,
        }
      : item
  );
  return (
    <section className="report-panel report-suggestions" aria-labelledby="report-suggestions">
      <p className="report-overline"><Lightbulb aria-hidden="true" />Content review</p>
      <h2 id="report-suggestions">Suggestions</h2>
      {suggestions.length ? (
        <ul>{suggestions.map((item, i) => (
          <li key={item.title}>
            <details open={i === 0}>
              <summary>
                <span>
                  <strong>{item.title}</strong>
                  <span className="report-meta">{item.signal}</span>
                </span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <p className="report-idea">{item.action.replace(/ Guide guide\b/g, " Guide")}</p>
            </details>
          </li>
        ))}</ul>
      ) : <p className="report-empty">No recommendations yet. Suggestions appear when there is activity to review.</p>}
    </section>
  );
}

function DetailSection({ icon: Icon, title, description, children }) {
  return (
    <details className="report-section">
      <summary>
        <Icon aria-hidden="true" />
        <span><strong>{title}</strong><span className="report-meta">{description}</span></span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="report-detail">{children}</div>
    </details>
  );
}

function Ranking({ title, rows, unit, empty }) {
  return (
    <section>
      <h3>{title}</h3>
      {rows.length ? (
        <ul className="report-ranking">
          {rows.map((item, i) => (
            <li key={item.id ?? i}>
              <span>{item.label || item.lessonTitle}
                {item.moduleTitle && <span className="report-meta">{item.moduleTitle}</span>}
              </span>
              <span>{formatNumber(item.value)} <small>{unitFor(item.value, unit)}</small></span>
            </li>
          ))}
        </ul>
      ) : <p className="report-meta">{empty}</p>}
    </section>
  );
}

function Scorecard({ data }) {
  const progress = data.moduleProgress.some(row => row.completed > 0);
  return (
    <dl className="report-scorecard">
      {data.contentHealth.map(item => {
        const hideModule = item.id === "weak-module" && !progress;
        const label = { "weak-module": "Lowest completion", "drop-off": "Largest gap in starts" }[item.id] || item.label;
        return (
          <div key={item.id}>
            <dt>{label}</dt>
            <dd>{hideModule ? "No saved module progress" : <><strong>{item.value}</strong>{item.id === "drop-off" && !data.dropOffs.length ? "No gap recorded" : item.detail}</>}</dd>
          </div>
        );
      })}
    </dl>
  );
}

function VideoList({ data, query, setQuery }) {
  const field = useRef(null);
  const heading = useRef(null);
  const text = query.trim().toLowerCase();
  const matches = data.mostUsedVideos.filter(row =>
    (row.label + " " + row.category).toLowerCase().includes(text)
  );
  const noVideos = !data.mostUsedVideos.length;
  return (
    <section className="report-videos">
      <h3 tabIndex={-1} ref={heading}>Top videos</h3>
      <p className="report-meta">Up to six videos. Signals include activity in the selected period and current saves. Topics also include watch-later selections.</p>
      {(!noVideos || query) && (
        <div className="report-search">
          <label>
            <Search aria-hidden="true" /><span className="sr-only">Filter top videos by title or topic</span>
            <input ref={field} type="text" value={query} onChange={event => setQuery(event.target.value)} placeholder="Filter by title or topic" />
          </label>
          {query && <button type="button" onClick={() => { setQuery(""); (noVideos ? heading : field).current.focus(); }}>
            <X aria-hidden="true" /> Clear
          </button>}
        </div>
      )}
      <p role="status" className="report-meta">
        {noVideos ? "No ranked videos for this period." : !matches.length ? "No videos match that filter." :
          text ? formatNumber(matches.length) + " of " + formatNumber(data.mostUsedVideos.length) + " videos" : null}
      </p>
      {matches.length > 0 && <ul className="report-ranking">
        {matches.map(video => <li key={video.id}>
          <span>{video.label}<span className="report-meta">{video.category}</span></span>
          <span>{formatNumber(video.value)} <small>{unitFor(video.value, "signals")}</small></span>
        </li>)}
      </ul>}
    </section>
  );
}

function ReportDetails({ data, query, setQuery }) {
  return (
    <section aria-labelledby="report-more" className="report-more">
      <h2 id="report-more">Explore the details</h2>
      <DetailSection icon={GraduationCap} title="Learning progress"
        description="Module completion and next unfinished lessons">
        <div className="report-columns">
          <section>
            <h3>Module completion</h3>
            {data.totals.totalUsers ? <ul className="report-progress">
              {data.moduleProgress.map(row => (
                <li key={row.id}>
                  <div><span>{row.title}</span><strong>{row.completion}%</strong></div>
                  <span className="report-meta">{row.subtitle}</span>
                  <span className="report-track" aria-hidden="true"><span style={{ width: Math.max(0, Math.min(row.completion, 100)) + "%" }} /></span>
                </li>
              ))}
            </ul> : <p className="report-meta">No partner profiles available.</p>}
          </section>
          <Ranking title="Next unfinished lessons" rows={data.resumePoints} unit="profiles" empty="No partially completed modules yet." />
        </div>
      </DetailSection>
      <DetailSection icon={Building2} title="Partner organizations" description="Affiliations reported on partner profiles">
        <Ranking title="Profiles by affiliation" rows={data.organizationBreakdown} unit="profiles" empty="No organization affiliations yet." />
      </DetailSection>
      <DetailSection icon={ClipboardList} title="Content scorecard" description="Completion gaps, popular content and recommendation clicks">
        <Scorecard data={data} />
        <p className="report-meta">Gaps compare lesson starts and completions in this browser only. They do not tell us how many people stopped learning.</p>
        <div className="report-columns">
          <Ranking title="More starts than completions" rows={data.dropOffs} unit="extra starts" empty="No gaps recorded for this period." />
          <Ranking title="Recommendation clicks" rows={data.recommendationClicks} unit="clicks" empty="No recommendation clicks recorded for this period." />
        </div>
      </DetailSection>
      <DetailSection icon={LibraryBig} title="Guides and videos" description="Guide opens, video topics and searchable top videos">
        <div className="report-columns">
          <Ranking title="Most opened guides" rows={data.guideUsage.slice(0, 6)} unit="opens" empty="No guide opens recorded for this period." />
          <Ranking title="Video topics" rows={data.topicInterest.slice(0, 6)} unit="signals" empty="No video topics to show yet." />
        </div>
        <p className="report-meta">On current profiles: {count(data.totals.savedVideos, "video saves")} and {count(data.totals.watchLaterAdds, "watch-later selections")}.</p>
        <VideoList data={data} query={query} setQuery={setQuery} />
      </DetailSection>
    </section>
  );
}

// Present the existing snapshot only; the parent owns access and data loading.
export function AdminReport({ data, dataLoading, range, setRange, query, setQuery, darkMode, setDarkMode, navigate, logout, refresh }) {
  return (
    <main className="owner-report" data-appearance={darkMode ? "dark" : "light"}>
      <div className="report-page">
        <ReportHeader {...{ darkMode, setDarkMode, navigate, logout }} />
        <Participation {...{ data, dataLoading, range, setRange, refresh }} />
        <div className="report-feature">
          <Activity data={data} />
          <Suggestions items={data.insights} largestGap={data.dropOffs[0]} />
        </div>
        <section className="report-traffic" aria-label="Site traffic">
          <Globe2 aria-hidden="true" />
          <h2>Site traffic</h2>
          <strong>Not connected</strong>
          <p>Site-wide page views are unavailable. Partner profiles are not a visitor count.</p>
        </section>
        <ReportDetails data={data} query={query} setQuery={setQuery} />
      </div>
    </main>
  );
}
