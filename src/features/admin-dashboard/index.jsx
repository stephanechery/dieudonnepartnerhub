import React, { useEffect, useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { AdminReport } from "./AdminReport";
import { useOwnerTraffic } from "./useOwnerTraffic";
import AuthPanel from "../partner-dashboard/components/AuthPanel";
import { PartnerDashboardProvider, usePartnerDashboard } from "../partner-dashboard/state/PartnerDashboardContext";
import {
  getAdminDashboardData,
  getAdminDashboardDataAsync,
  isAdminUser,
  isConfiguredOwnerUser,
} from "../partner-dashboard/services/analyticsService";

export { AdminReport };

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
  const ownerId = !authLoading && allowed && isConfiguredOwnerUser(authUser) ? authUser?.uid : null;
  const traffic = useOwnerTraffic(ownerId, range, refreshKey);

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

  return <AdminReport {...{ data, dataLoading, traffic, range, setRange, query, setQuery, darkMode, setDarkMode, navigate, logout }}
    refresh={() => setRefreshKey(value => value + 1)} />;
}

export default function AdminDashboardApp({ navigate }) {
  return (
    <PartnerDashboardProvider>
      <AdminDashboardInner navigate={navigate} />
    </PartnerDashboardProvider>
  );
}
