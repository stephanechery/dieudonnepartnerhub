import React, { useState } from "react";
import {
  ArrowLeft,
  LogOut,
  PanelLeftOpen,
  ShieldCheck,
} from "lucide-react";
import dieudonneDarkLogo from "../../../assets/Dieudonne_Dark_Logo.png";
import {
  getInitialDesktopSidebarVisibility,
  persistDesktopSidebarVisibility,
} from "../utils/desktopSidebar";
import DesktopPlatformNav from "./DesktopPlatformNav";
import ThemeToggle from "./ThemeToggle";
import EntryHeader from "./EntryHeader";
import { entryText } from "../data/entryCopy";

const pageLabels = {
  today: "Today",
  training: "Training",
  guides: "Guides",
  data: "Maternal Data",
  resources: "Resources",
  videos: "Videos",
  more: "More",
};

export default function DashboardShell({
  activeItem = "today",
  authUser,
  metrics,
  onLogout,
  onNavigateHome,
  onNavigatePlatform,
  children,
  embedded = false,
  showHomeButton = true,
  homeLabel = "Site Home",
  darkMode = false,
  language = "en",
  onLanguageChange,
  onToggleTheme,
  translateText = (value) => value,
}) {
  const tx = (value) => translateText(value);
  const [desktopSidebarVisible, setDesktopSidebarVisible] = useState(() =>
    getInitialDesktopSidebarVisibility()
  );
  const setSidebarVisible = (visible) => {
    setDesktopSidebarVisible(visible);
    persistDesktopSidebarVisibility(visible);
  };
  const currentPageLabel = tx(pageLabels[activeItem] || "Partner Platform");
  // Keep the compact Maternal Data header treatment consistent across the
  // Partner Platform. Embedded uses retain their smaller host-controlled shell.
  const useMaternalDataHeaderTreatment = !embedded;
  const compactHeader = ["data", "resources", "guides"].includes(activeItem) && !embedded;

  const identityBlock = (
    <div className="flex min-w-0 items-center gap-3 sm:items-start sm:gap-4">
      <img
        src={dieudonneDarkLogo}
        alt="Dieudonne logo"
        className={`h-9 w-auto max-w-[28%] shrink-0 rounded-lg border object-contain p-1 sm:h-12 md:hidden ${darkMode ? "border-slate-600 bg-slate-800" : "border-slate-200 bg-slate-50"}`}
      />
      <div className="min-w-0">
        <p className={`hidden text-[10px] font-black uppercase tracking-[0.18em] md:block ${darkMode ? "text-cyan-300" : "text-cyan-700"}`}>
          {useMaternalDataHeaderTreatment ? tx("Partner Platform") : currentPageLabel}
        </p>
        <h1 className={`text-lg font-black leading-tight tracking-tight sm:text-2xl md:text-2xl xl:text-[1.75rem] ${darkMode ? "text-slate-100" : "text-slate-900"}`}>
          <span className="break-words [overflow-wrap:anywhere] md:hidden">{compactHeader ? currentPageLabel : tx("Partner Platform")}</span>
          <span className="hidden md:inline">
            {useMaternalDataHeaderTreatment
              ? currentPageLabel
              : <>{tx("Welcome back")}, {authUser.displayName || tx("Partner")}</>}
          </span>
        </h1>
        <p className={`mt-1 hidden text-sm leading-relaxed sm:block ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          <span className="md:hidden">{tx("Signed in as")} {authUser.displayName}</span>
          <span className="hidden md:inline">
            {useMaternalDataHeaderTreatment
              ? <>{tx("Welcome back")}, {authUser.displayName || tx("Partner")}</>
              : tx("Your focused support plan and training progress.")}
          </span>
        </p>
      </div>
    </div>
  );

  const showMenuControl = !embedded && !desktopSidebarVisible ? (
    <button
      type="button"
      onClick={() => setSidebarVisible(true)}
      aria-controls="partner-platform-sidebar"
      aria-expanded="false"
      className={`hidden min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 md:inline-flex ${
        darkMode
          ? "border-cyan-300/25 bg-cyan-300/10 text-cyan-100 hover:bg-cyan-300/15 focus-visible:ring-offset-slate-900"
          : "border-cyan-200 bg-cyan-50 text-cyan-800 hover:bg-cyan-100 focus-visible:ring-offset-white"
      }`}
    >
      <PanelLeftOpen className="h-4 w-4" aria-hidden="true" /> {tx("Show menu")}
    </button>
  ) : null;

  const progressStatus = (
    <div className={`${useMaternalDataHeaderTreatment ? "flex min-h-9 items-center justify-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold" : "col-span-2 hidden min-h-9 items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-bold sm:col-span-1 sm:min-h-0 sm:justify-start sm:py-1.5 2xl:flex"} ${darkMode ? "border-emerald-900/50 bg-emerald-900/30 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
      <ShieldCheck className="h-4 w-4" aria-hidden="true" /> {tx("Progress Tracking Active")}
    </div>
  );

  const themeControl = onToggleTheme ? (
    <ThemeToggle
      darkMode={darkMode}
      onToggle={onToggleTheme}
      translateText={translateText}
      className={useMaternalDataHeaderTreatment ? "w-full sm:w-auto" : "col-span-2 w-full sm:col-span-1 sm:w-auto"}
    />
  ) : null;


  const homeControl = showHomeButton ? (
    <button
      type="button"
      onClick={onNavigateHome}
      className={`${useMaternalDataHeaderTreatment ? "hidden min-h-11 items-center justify-center md:inline-flex" : "hidden min-h-11 w-full items-center justify-center sm:min-h-0 sm:w-auto sm:justify-start sm:px-3 md:flex"} gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition ${
        darkMode
          ? "border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
      }`}
    >
      <ArrowLeft className="h-4 w-4" /> {tx(homeLabel)}
    </button>
  ) : null;

  const logoutControl = (
    <button
      type="button"
      onClick={onLogout}
      className={`${useMaternalDataHeaderTreatment ? "hidden min-h-11 items-center justify-center border md:inline-flex" : "hidden min-h-11 w-full items-center justify-center sm:min-h-0 sm:w-auto sm:justify-start sm:px-3 md:flex"} gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${
        useMaternalDataHeaderTreatment
          ? darkMode
            ? "border-rose-400/20 bg-transparent text-rose-200 hover:bg-rose-400/10"
            : "border-rose-200 bg-transparent text-rose-700 hover:bg-rose-50"
          : darkMode
            ? "bg-gradient-to-r from-rose-600 to-pink-600 text-white hover:from-rose-500 hover:to-pink-500"
            : "bg-gradient-to-r from-slate-900 to-slate-700 text-white hover:from-slate-800 hover:to-slate-700"
      }`}
    >
      <LogOut className="h-4 w-4" /> {tx("Log Out")}
    </button>
  );

  return (
    <div
      className={
        embedded
          ? "relative w-full"
          : `relative min-h-[100dvh] px-3 py-4 sm:px-4 sm:py-6 md:min-h-screen md:px-0 md:py-0 ${activeItem === "data" ? "maternal-data-shell" : ""} ${darkMode ? "bg-slate-900" : "bg-slate-50"}`
      }
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-500/10 via-rose-500/5 to-transparent" />
      <div
        className={
          embedded
            ? "relative z-10 w-full"
            : "relative z-10 mx-auto flex w-full max-w-[1440px] items-stretch md:min-h-screen"
        }
      >
        {!embedded && desktopSidebarVisible && (
          <DesktopPlatformNav
            activeItem={activeItem}
            authUser={authUser}
            metrics={metrics}
            onNavigate={onNavigatePlatform}
            onHide={() => setSidebarVisible(false)}
            darkMode={darkMode}
            translateText={translateText}
          />
        )}

        <div className={embedded ? "w-full" : "min-w-0 flex-1 [overflow-wrap:anywhere] md:px-8 md:py-7 lg:px-10"}>
          {(activeItem === "today" || activeItem === "training") && !embedded ? (
            <div className="ph-entry ph-today-header" data-entry-theme={darkMode ? "dark" : "light"}>
              <h1 className="sr-only" data-no-translate="true">{currentPageLabel}</h1>
              <EntryHeader {...{ language, onLanguageChange, darkMode, onToggleTheme }}>
                <div className="hidden items-center gap-2 md:flex">
                  {showMenuControl}
                  <button type="button" onClick={onLogout} aria-label={entryText(language, "Sign out")}
                    title={entryText(language, "Sign out")}>
                    <LogOut size={20} aria-hidden="true" />
                  </button>
                </div>
              </EntryHeader>
            </div>
          ) : <header
            className={`${useMaternalDataHeaderTreatment ? "mb-4 block px-3 py-3 sm:px-4 sm:py-4" : "mb-4 flex flex-col justify-between gap-3 px-3 py-3 sm:mb-6 sm:gap-4 sm:px-5 sm:py-5 md:flex-row md:items-center"} rounded-[1.5rem] border sm:rounded-[1.75rem] ${
              darkMode
                ? "border-slate-700 bg-slate-800/94 shadow-xl shadow-slate-950/20"
                : "border-slate-200 bg-white/95 shadow-sm"
            }`}
          >
            {compactHeader ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                {identityBlock}
                <div className="flex flex-wrap items-center gap-2">
                  <nav aria-label={tx("Partner Platform navigation")} className="hidden items-center gap-2 md:flex">{showMenuControl}{homeControl}</nav>
                  {themeControl}{logoutControl}
                </div>
              </div>
            ) : useMaternalDataHeaderTreatment ? (
              <div className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <nav aria-label={tx("Partner Platform navigation")} className="hidden min-w-0 flex-wrap items-center gap-2 md:flex">
                    {showMenuControl}
                    {homeControl}
                  </nav>
                  <div className="flex flex-wrap items-center justify-end gap-2 sm:ml-auto">
                    {themeControl}
                    {logoutControl}
                  </div>
                </div>
                <div className={`flex flex-col gap-3 border-t pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
                  {identityBlock}
                  {progressStatus}
                </div>
              </div>
            ) : (
              <>
                {identityBlock}
                <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end">
                  {showMenuControl}
                  {progressStatus}
                  {themeControl}
                  {homeControl}
                  {logoutControl}
                </div>
              </>
            )}
          </header>}

          {children}
        </div>
      </div>
    </div>
  );
}
