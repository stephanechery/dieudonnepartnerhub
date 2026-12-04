import React, { useEffect, useState } from "react";
import {
  Globe2,
  ArrowLeft,
  BookOpenCheck,
  Building2,
  CalendarDays,
  Eye,
  Filter,
  Lightbulb,
  LineChart,
  Lock,
  Moon,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sun,
  Users,
  Video,
} from "lucide-react";
import AuthPanel from "../partner-dashboard/components/AuthPanel";
import { PartnerDashboardProvider, usePartnerDashboard } from "../partner-dashboard/state/PartnerDashboardContext";
import {
  getAdminDashboardData,
  getAdminDashboardDataAsync,
  isAdminUser,
} from "../partner-dashboard/services/analyticsService";

const formatNumber = (value) => new Intl.NumberFormat().format(value || 0);

const maxValue = (rows, key) => Math.max(1, ...rows.map((row) => row[key] || 0));

function KpiTile({ icon: Icon, label, value, detail, tone = "cyan", darkMode = true }) {
  const toneClass = {
    cyan: darkMode ? "text-cyan-200 border-cyan-300/20 bg-cyan-300/10" : "text-cyan-700 border-cyan-200 bg-cyan-50",
    emerald: darkMode ? "text-emerald-200 border-emerald-300/20 bg-emerald-300/10" : "text-emerald-700 border-emerald-200 bg-emerald-50",
    violet: darkMode ? "text-violet-200 border-violet-300/20 bg-violet-300/10" : "text-violet-700 border-violet-200 bg-violet-50",
    rose: darkMode ? "text-rose-200 border-rose-300/20 bg-rose-300/10" : "text-rose-700 border-rose-200 bg-rose-50",
  }[tone];

  return (
    <article className={`min-w-0 rounded-2xl border p-3 sm:p-4 ${
      darkMode
        ? "border-white/10 bg-white/[0.045] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:bg-white/[0.065]"
        : "border-slate-200 bg-white shadow-sm hover:border-cyan-200"
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-sm font-semibold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            {label}
          </p>
          <p className={`mt-1 text-2xl font-bold tabular-nums ${darkMode ? "text-white" : "text-slate-950"}`}>{value}</p>
        </div>
        <span aria-hidden="true" className={`hidden rounded-xl border p-2 sm:block ${toneClass}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className={`mt-2 text-xs leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>{detail}</p>
    </article>
  );
}

function SectionPanel({ title, eyebrow, children, className = "", darkMode = true }) {
  return (
    <section className={`rounded-[1.6rem] border p-3 sm:p-4 ${
      darkMode ? "border-white/10 bg-slate-900/72 shadow-xl shadow-black/15" : "border-slate-200 bg-white shadow-sm"
    } ${className}`}>
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={`text-[10px] font-black uppercase tracking-[0.18em] ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>{eyebrow}</p>
          <h2 className={`mt-1 text-lg font-black tracking-tight ${darkMode ? "text-white" : "text-slate-950"}`}>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function ProgressRow({ label, detail, value, darkMode = true }) {
  return (
    <div className={`rounded-2xl border p-3 ${darkMode ? "border-white/10 bg-white/[0.035]" : "border-slate-200 bg-slate-50"}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className={`truncate text-sm font-black ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{label}</p>
          <p className="mt-0.5 truncate text-xs font-semibold text-slate-500">{detail}</p>
        </div>
        <span className={`text-sm font-black ${darkMode ? "text-cyan-200" : "text-cyan-700"}`}>{value}%</span>
      </div>
      <div className={`mt-3 h-2 rounded-full ${darkMode ? "bg-slate-800" : "bg-slate-200"}`}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-300"
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}

function TrendChart({ rows, darkMode = true }) {
  if (!rows.some(row => row.lessons || row.videos || row.guides)) {
    return <p className={`rounded-xl border border-dashed px-4 py-6 text-sm ${darkMode ? "border-slate-700 text-slate-300" : "border-slate-300 text-slate-600"}`}>No learning activity recorded for this period.</p>;
  }
  const peak = Math.max(...["lessons", "videos", "guides"].map(key => maxValue(rows, key)));

  return (
    <div className={`grid h-52 grid-cols-7 items-end gap-1.5 rounded-2xl border p-3 sm:h-64 sm:gap-2 sm:p-4 ${darkMode ? "border-white/10 bg-slate-950/70" : "border-slate-200 bg-slate-50"}`}>
      {rows.map((row) => (
        <div key={row.key} className="flex h-full min-w-0 flex-col justify-end gap-2">
          <span className="sr-only">{row.label}: {row.lessons} lesson events, {row.videos} video events, {row.guides} guide opens.</span>
          <div className="flex flex-1 items-end justify-center gap-1">
            <span
              className="w-1.5 rounded-t-full bg-cyan-300 sm:w-2"
              style={{ height: `${row.lessons / peak * 100}%` }}
              title={`${row.lessons} lesson events`}
            />
            <span
              className="w-1.5 rounded-t-full bg-violet-300 sm:w-2"
              style={{ height: `${row.videos / peak * 100}%` }}
              title={`${row.videos} video views`}
            />
            <span
              className="w-1.5 rounded-t-full bg-emerald-300 sm:w-2"
              style={{ height: `${row.guides / peak * 100}%` }}
              title={`${row.guides} guide opens`}
            />
          </div>
          <p className="truncate text-center text-[10px] font-black uppercase text-slate-500">{row.label}</p>
        </div>
      ))}
    </div>
  );
}

function RankedList({ rows, emptyLabel, valueLabel = "signals", darkMode = true }) {
  if (!rows.length) {
    return (
      <div className={`rounded-2xl border border-dashed p-5 text-sm font-semibold text-slate-500 ${darkMode ? "border-white/10 bg-white/[0.025]" : "border-slate-300 bg-slate-50"}`}>
        {emptyLabel}
      </div>
    );
  }

  const max = Math.max(1, ...rows.map((row) => row.value || 0));

  return (
    <div className="space-y-3">
      {rows.map((row, index) => (
        <div key={`${row.id}-${index}`} className={`rounded-2xl border p-3 ${darkMode ? "border-white/10 bg-white/[0.035]" : "border-slate-200 bg-slate-50"}`}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className={`truncate text-sm font-black ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{row.label || row.lessonTitle}</p>
              <p className="mt-0.5 truncate text-xs font-semibold text-slate-500">
                {row.category || row.moduleTitle || valueLabel}
              </p>
            </div>
            <span className={`rounded-full border px-2.5 py-1 text-xs font-black ${darkMode ? "border-cyan-300/20 bg-cyan-300/10 text-cyan-100" : "border-cyan-200 bg-cyan-50 text-cyan-700"}`}>
              {formatNumber(row.value)}
            </span>
          </div>
          <div className={`mt-3 h-1.5 rounded-full ${darkMode ? "bg-slate-800" : "bg-slate-200"}`}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-300"
              style={{ width: `${Math.max(8, (row.value / max) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function AccessDenied({ authUser, onBack }) {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-2xl rounded-[1.8rem] border border-amber-300/20 bg-amber-300/10 p-6 shadow-xl">
        <div className="flex items-start gap-4">
          <span className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-3 text-amber-100">
            <Lock className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-200">Admin access required</p>
            <h1 className="mt-2 text-2xl font-black text-white">This dashboard is restricted.</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Signed in as {authUser?.email || "an unknown user"}. This hub only opens for the configured owner email.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-black text-white transition hover:bg-white/[0.1]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Partner Hub
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function AdminDashboardInner({ navigate }) {
  const { authUser, authLoading, profile, logout } = usePartnerDashboard();
  const [range, setRange] = useState("7d");
  const [query, setQuery] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [data, setData] = useState(() => getAdminDashboardData("7d"));
  const [dataLoading, setDataLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.localStorage.getItem("dieudonne-theme") !== "light";
  });

  const allowed = isAdminUser(authUser, profile);

  useEffect(() => {
    window.localStorage.setItem("dieudonne-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    if (!authUser || !allowed) return undefined;

    let active = true;
    setDataLoading(true);
    getAdminDashboardDataAsync(range)
      .then((nextData) => {
        if (active) setData(nextData);
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authUser, allowed, range, refreshKey]);


  if (authLoading) {
    return (
      <main className={`min-h-screen px-4 py-10 text-center ${darkMode ? "bg-slate-950 text-slate-300" : "bg-slate-50 text-slate-600"}`}>
        Loading admin dashboard...
      </main>
    );
  }

  if (!authUser) {
    return (
      <main className={`min-h-screen px-4 py-8 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
        <div className="mx-auto max-w-5xl">
          <AuthPanel darkMode={darkMode} authRedirectPath="/owner-admin" />
        </div>
      </main>
    );
  }

  if (!allowed) {
    return <AccessDenied authUser={authUser} onBack={() => navigate("/partner-dashboard")} />;
  }

  return <AdminReport {...{ data, dataLoading, range, setRange, query, setQuery, darkMode, setDarkMode, navigate, logout }}
    refresh={() => setRefreshKey(value => value + 1)} />;
}

// Presentation only: the owner route above controls access and supplies data.
export function AdminReport({ data, dataLoading, range, setRange, query, setQuery, darkMode, setDarkMode, navigate, logout, refresh }) {
  const filteredVideos = data.mostUsedVideos.filter(video =>
    `${video.label} ${video.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <main className={`min-h-screen overflow-hidden ${darkMode ? "bg-[#050914] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      <div className={`pointer-events-none fixed inset-0 ${
        darkMode
          ? "bg-[radial-gradient(circle_at_16%_10%,rgba(34,211,238,0.13),transparent_30%),radial-gradient(circle_at_82%_4%,rgba(167,139,250,0.13),transparent_28%),linear-gradient(180deg,rgba(15,23,42,0.38),rgba(2,6,23,0.96))]"
          : "bg-[radial-gradient(circle_at_14%_8%,rgba(14,165,233,0.12),transparent_30%),radial-gradient(circle_at_82%_6%,rgba(99,102,241,0.09),transparent_28%),linear-gradient(180deg,rgba(248,250,252,0.92),rgba(241,245,249,0.98))]"
      }`} />
      <div className="relative mx-auto max-w-[1440px] px-3 py-4 sm:px-6 sm:py-5 lg:px-8">
        <header className={`mb-5 rounded-[1.7rem] border p-3 backdrop-blur-xl sm:p-4 ${
          darkMode ? "border-white/10 bg-slate-950/72 shadow-2xl shadow-black/25" : "border-slate-200 bg-white/88 shadow-sm"
        }`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
              <img
                src="/assets/dieudonne-foundation-logo-transparent-300dpi.png"
                alt="Dieudonne logo"
                className="hidden h-auto w-24 shrink-0 sm:block"
              />
              <div className="min-w-0">
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>
                  Dieudonne Partner Hub
                </p>
                <h1 className={`mt-1 text-xl font-black tracking-tight sm:text-3xl ${darkMode ? "text-white" : "text-slate-950"}`}>
                  Admin Dashboard
                </h1>
                <p className={`mt-1 max-w-3xl text-xs font-semibold leading-relaxed sm:text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                  Review participation and see which learning tools partners use.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 [&>button]:w-auto [&>button]:whitespace-nowrap">
              <button
                type="button"
                onClick={() => setDarkMode((current) => !current)}
                aria-pressed={darkMode}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-sm font-black transition sm:w-auto sm:px-4 ${
                  darkMode
                    ? "border-white/10 bg-white/[0.04] text-amber-200 hover:bg-white/[0.08]"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>
              <button
                type="button"
                onClick={refresh}
                disabled={dataLoading}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-sm font-black transition sm:w-auto sm:px-4 ${
                  darkMode ? "border-white/10 bg-white/[0.04] text-slate-100 hover:bg-white/[0.08]" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <RefreshCcw className="h-4 w-4" />
                {dataLoading ? "Refreshing" : "Refresh"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/partner-dashboard")}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-sm font-black transition sm:w-auto sm:px-4 ${
                  darkMode ? "border-white/10 bg-white/[0.04] text-slate-100 hover:bg-white/[0.08]" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <ArrowLeft className="h-4 w-4" />
                Partner Hub
              </button>
              <button
                type="button"
                onClick={logout}
                className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${darkMode ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-950"}`}
              >
                Log out
              </button>
            </div>
          </div>
        </header>

        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Participation overview</h2>
            <p className={`mt-1 text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>Profiles show learning progress. Guide and video activity comes from this browser.</p>
          </div>
          <fieldset className="min-w-0">
            <legend className="mb-1 text-xs font-semibold">Activity period</legend>
              <div className={`inline-flex rounded-2xl border p-1 sm:col-span-1 sm:w-auto ${darkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-100"}`}>
                {["7d", "14d", "30d", "all"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={range === item}
                    onClick={() => setRange(item)}
                    className={`min-h-11 flex-1 rounded-xl px-3 py-2 text-xs font-black uppercase tracking-wide transition sm:flex-none ${
                      range === item
                        ? "bg-cyan-300 text-slate-950"
                        : darkMode
                          ? "text-slate-400 hover:text-white"
                          : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {item === "all" ? "All time" : item.replace("d", " days")}
                  </button>
                ))}
              </div>
          </fieldset>
        </div>

        <section aria-label="Participation metrics" className="mb-5 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 xl:grid-cols-5">
          <KpiTile
            icon={Users}
            label="Partner profiles"
            value={formatNumber(data.totals.totalUsers)}
            detail={`${formatNumber(data.totals.activeUsers)} active during ${data.rangeLabel}.`}
            tone="cyan"
            darkMode={darkMode}
          />
          <KpiTile
            icon={Building2}
            label="Organizations"
            value={formatNumber(data.totals.organizationCount)}
            detail="Reported by partners on their profiles."
            tone="emerald"
            darkMode={darkMode}
          />
          <KpiTile
            icon={BookOpenCheck}
            label="Lesson completions"
            value={formatNumber(data.totals.lessonCompletions)}
            detail={`${formatNumber(data.totals.quizCompletions)} lessons have saved quiz results. ${formatNumber(data.totals.lessonStarts)} starts tracked during ${data.rangeLabel}.`}
            tone="emerald"
            darkMode={darkMode}
          />
          <KpiTile
            icon={ShieldCheck}
            label="Guide opens"
            value={formatNumber(data.totals.guideOpens)}
            detail={`From this browser during ${data.rangeLabel}.`}
            tone="violet"
            darkMode={darkMode}
          />
          <KpiTile
            icon={Video}
            label="Video hub opens"
            value={formatNumber(data.totals.videoHubViews)}
            detail={`${formatNumber(data.totals.videoViews)} plays during ${data.rangeLabel}; ${formatNumber(data.totals.savedVideos)} saved now and ${formatNumber(data.totals.watchLaterAdds)} on watch later.`}
            tone="rose"
            darkMode={darkMode}
          />
        </section>

        <section aria-label="Site traffic" className={`mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border px-4 py-3 ${darkMode ? "border-slate-700 bg-slate-900/80" : "border-slate-200 bg-white"}`}>
          <h2 className="flex items-center gap-2 font-bold"><Globe2 aria-hidden="true" className="h-5 w-5" /> Site traffic</h2>
          <span className={`rounded-full px-2 py-1 text-xs font-semibold ${darkMode ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-700"}`}>Not connected</span>
          <p className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>Site-wide page views are unavailable. Partner profiles are not a visitor count.</p>
        </section>
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.25fr_0.75fr]">
          <SectionPanel title="Recent Activity Trends" eyebrow="Activity" darkMode={darkMode}>
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wide text-slate-500">
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-cyan-300" /> Lessons</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-violet-300" /> Videos</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" /> Guides</span>
            </div>
            <TrendChart rows={data.trends} darkMode={darkMode} />
          </SectionPanel>

          <SectionPanel title="What To Improve Next" eyebrow="Insights" darkMode={darkMode}>
            <div className="space-y-3">
              {!data.insights.length && <p className="text-sm">No recommendations yet. Check back when learning activity is recorded.</p>}
              {data.insights.map((insight) => (
                <article key={insight.title} className={`rounded-2xl border p-4 ${darkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-50"}`}>
                  <p className={`flex items-center gap-2 text-sm font-black ${darkMode ? "text-white" : "text-slate-900"}`}>
                    <Lightbulb className="h-4 w-4 text-amber-200" />
                    {insight.title}
                  </p>
                  <p className={`mt-2 text-xs font-semibold leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{insight.signal}</p>
                  <p className={`mt-3 rounded-xl border p-3 text-xs font-bold leading-relaxed ${darkMode ? "border-cyan-300/15 bg-cyan-300/10 text-cyan-100" : "border-cyan-200 bg-cyan-50 text-cyan-800"}`}>
                    {insight.action}
                  </p>
                </article>
              ))}
            </div>
          </SectionPanel>
        </div>

        <details className="mt-5">
          <summary className="w-fit cursor-pointer rounded-lg px-2 py-3 text-sm font-bold">View detailed content scorecard</summary>
        <SectionPanel title="Content Health Scorecard" eyebrow="Decision support" darkMode={darkMode}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
            {data.contentHealth.map((item) => (
              <article
                key={item.id}
                className={`rounded-2xl border p-4 ${
                  darkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-50"
                }`}
              >
                <p className={`text-[10px] font-black uppercase tracking-[0.16em] ${darkMode ? "text-slate-500" : "text-slate-500"}`}>
                  {item.label}
                </p>
                <p className={`mt-2 text-2xl font-black ${darkMode ? "text-white" : "text-slate-950"}`}>
                  {item.value}
                </p>
                <p className={`mt-1 min-h-10 text-sm font-bold leading-snug ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </SectionPanel>

        </details>
        <SectionPanel title="Partner Organizations" eyebrow="Affiliation" className="mt-5" darkMode={darkMode}>
          <RankedList
            rows={data.organizationBreakdown}
            emptyLabel="No organization affiliations yet."
            valueLabel="users"
            darkMode={darkMode}
          />
        </SectionPanel>

        <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
          <SectionPanel title="Module Progress" eyebrow="Learning" className="xl:col-span-2" darkMode={darkMode}>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {data.moduleProgress.map((module) => (
                <ProgressRow
                  key={module.id}
                  label={module.title}
                  detail={module.subtitle}
                  value={module.completion}
                  darkMode={darkMode}
                />
              ))}
            </div>
          </SectionPanel>

          <SectionPanel title="Common Resume Points" eyebrow="Return behavior" darkMode={darkMode}>
            <RankedList rows={data.resumePoints} emptyLabel="No resume point signal yet." valueLabel="users" darkMode={darkMode} />
          </SectionPanel>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
          <SectionPanel title="Most-Used Guides" eyebrow="Interactive guides" darkMode={darkMode}>
            <RankedList rows={data.guideUsage.slice(0, 6)} emptyLabel="No guide opens tracked yet." valueLabel="opens" darkMode={darkMode} />
          </SectionPanel>

          <SectionPanel title="Topic Interest" eyebrow="Video hub" darkMode={darkMode}>
            <RankedList rows={data.topicInterest.slice(0, 6)} emptyLabel="No video topic signal yet." valueLabel="signals" darkMode={darkMode} />
          </SectionPanel>

          <SectionPanel title="Drop-Off Areas" eyebrow="Content risk" darkMode={darkMode}>
            <RankedList rows={data.dropOffs} emptyLabel="No drop-off pattern detected yet." valueLabel="starts without completion" darkMode={darkMode} />
          </SectionPanel>
        </div>

        <SectionPanel title="Recommendation Follow-Through" eyebrow="Next action" className="mt-5" darkMode={darkMode}>
          <RankedList rows={data.recommendationClicks} emptyLabel="No recommendation clicks tracked yet." valueLabel="clicks" darkMode={darkMode} />
        </SectionPanel>

        <SectionPanel title="Video Decision Table" eyebrow="Content library" className="mt-5" darkMode={darkMode}>
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <label className="relative block min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter videos or topics"
                aria-label="Filter videos or topics"
                className={`h-11 w-full rounded-2xl border pl-11 pr-4 text-sm font-bold outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40 ${
                  darkMode ? "border-white/10 bg-white/[0.04] text-slate-100" : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
            </label>
            <div className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-black uppercase tracking-wide ${
              darkMode ? "border-white/10 bg-white/[0.04] text-slate-400" : "border-slate-200 bg-slate-50 text-slate-500"
            }`}>
              <Filter className="h-4 w-4" />
              Coarse learning signals only
            </div>
          </div>

          <div className={`overflow-x-auto rounded-2xl border ${darkMode ? "border-white/10" : "border-slate-200"}`}>
            <div className="min-w-0">
              <div className={`grid grid-cols-[1.5fr_0.8fr_0.4fr] px-4 py-3 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500 ${
                darkMode ? "bg-white/[0.06]" : "bg-slate-50"
              }`}>
                <span>Video</span>
                <span>Topic</span>
                <span className="text-right">Signals</span>
              </div>
              {filteredVideos.length ? (
                filteredVideos.map((video) => (
                  <div
                    key={video.id}
                    className={`grid grid-cols-[1.5fr_0.8fr_0.4fr] items-center gap-3 border-t px-4 py-3 text-sm ${darkMode ? "border-white/10" : "border-slate-200"}`}
                  >
                    <span className={`min-w-0 truncate font-black ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{video.label}</span>
                    <span className={`min-w-0 truncate font-semibold ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{video.category}</span>
                    <span className={`text-right font-black ${darkMode ? "text-cyan-100" : "text-cyan-700"}`}>{formatNumber(video.value)}</span>
                  </div>
                ))
              ) : (
                <div className={`border-t px-4 py-8 text-center text-sm font-semibold text-slate-500 ${darkMode ? "border-white/10" : "border-slate-200"}`}>
                  No videos match that filter.
                </div>
              )}
            </div>
          </div>
        </SectionPanel>

        <footer className="flex flex-col gap-2 py-6 text-xs font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4" />
            Last updated {new Date(data.lastUpdatedAt).toLocaleString()}
          </span>
          <span className="inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1"><LineChart className="h-4 w-4" /> Product analytics</span>
            <span className="inline-flex items-center gap-1"><Eye className="h-4 w-4" /> Learning signals only</span>
          </span>
        </footer>
      </div>
    </main>
  );
}

export default function AdminDashboardApp({ navigate }) {
  return (
    <PartnerDashboardProvider>
      <AdminDashboardInner navigate={navigate} />
    </PartnerDashboardProvider>
  );
}
