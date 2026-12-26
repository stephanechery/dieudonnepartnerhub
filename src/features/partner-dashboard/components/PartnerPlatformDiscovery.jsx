import React, { useMemo, useRef, useState } from "react";
import { useVisitState } from "./DashboardVisits";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  FileText,
  HeartHandshake,
  LoaderCircle,
  Search,
  ShieldAlert,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import {
  buildPartnerPlatformSearchIndex,
  getPartnerPlatformAskCandidateIds,
  localizePartnerPlatformSearchIndex,
  searchPartnerPlatform,
} from "../data/partnerPlatformSearch";
import { getCurrentAccessToken } from "../services/authService";
import { askPartnerHub } from "../services/askPartnerHubService";

const filters = [
  { id: "all", label: "All" },
  { id: "safety", label: "Safety" },
  { id: "lesson", label: "Lessons" },
  { id: "guide", label: "Guides" },
  { id: "video", label: "Videos" },
  { id: "data", label: "Data" },
  { id: "resource", label: "Resources" },
];

const kindMeta = {
  lesson: { label: "Lesson", Icon: BookOpen },
  guide: { label: "Guide", Icon: FileText },
  video: { label: "Video", Icon: Video },
  data: { label: "Data", Icon: BarChart3 },
  resource: { label: "Resources", Icon: HeartHandshake },
};

function SearchResult({ result, onSelect, translateText }) {
  const tx = (value) => translateText(value);
  const meta = kindMeta[result.kind] || kindMeta.lesson;
  const Icon = result.safety ? ShieldAlert : meta.Icon;
  const Element = result.kind === "resource" ? "a" : "button";

  return (
    <Element
      {...(result.kind === "resource"
        ? { href: `/partner-dashboard/resources/${result.sectionId}?resource=${result.resourceId}`, "data-return-id": `search-resource-${result.resourceId}` }
        : { type: "button", "data-return-id": `search-${result.id}`, onClick: () => onSelect(result) })}
      className={`group min-w-0 min-h-[5.5rem] w-full scroll-mb-28 items-start gap-3 rounded-2xl border p-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200 sm:min-h-24 sm:p-4 flex ${
        result.safety
          ? "border-rose-200 bg-rose-50 hover:border-rose-300 dark:border-rose-400/25 dark:bg-rose-400/10 dark:hover:border-rose-300/40"
          : "border-slate-200 bg-white hover:border-cyan-300 hover:bg-cyan-50/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/5"
      }`}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
          result.safety
            ? "border-rose-200 bg-white text-rose-700 dark:border-rose-400/25 dark:bg-slate-800 dark:text-rose-200"
            : "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className={`text-xs font-bold uppercase tracking-wide ${result.safety ? "text-rose-700 dark:text-rose-200" : "text-cyan-700 dark:text-cyan-300"}`}>
            {result.safety ? tx("Safety") : tx(meta.label)}
          </span>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {tx(result.category)}{result.region && result.region !== result.category ? ` · ${tx(result.region)}` : ""}
          </span>
        </span>
        <span className="mt-1 block text-base font-bold leading-snug text-slate-950 dark:text-white">
          {tx(result.title)}
        </span>
        <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {result.kind === "data"
            ? `${result.value} ${tx(result.unit)}. ${tx(result.detail)}`
            : tx(result.description)}
        </span>
      </span>
      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
    </Element>
  );
}

export default function PartnerPlatformDiscovery({
  checkOwner,
  curriculum,
  onOpenLesson,
  onOpenGuide,
  onOpenVideoHub,
  onOpenMaternalData,
  language = "en",
  translateText = (value) => value,
}) {
  const tx = (value) => translateText(value);
  const input = useRef(null);
  const [query, setQuery] = useVisitState("discovery.query", "");
  const [activeFilter, setActiveFilter] = useVisitState("discovery.filter", "all");
  const [showAllResults, setShowAllResults] = useVisitState("discovery.more", false);
  const [askState, setAskState] = useState({ status: "idle", answer: null, errorCode: "" });
  const baseIndex = useMemo(() => buildPartnerPlatformSearchIndex(curriculum), [curriculum]);
  const localizedIndex = useMemo(
    () => localizePartnerPlatformSearchIndex(baseIndex, tx),
    [baseIndex, translateText]
  );
  const allResults = useMemo(
    () => searchPartnerPlatform(localizedIndex, query, localizedIndex.length),
    [localizedIndex, query]
  );
  const results = useMemo(
    () =>
      activeFilter === "all"
        ? allResults
        : allResults.filter((entry) =>
            activeFilter === "safety" ? entry.safety : entry.kind === activeFilter
          ),
    [activeFilter, allResults]
  );
  const hasQuery = query.trim().length >= 2;
  const canAsk = query.trim().length >= 4 && askState.status !== "loading";
  const askCandidateIds = useMemo(
    () => getPartnerPlatformAskCandidateIds(localizedIndex, query, 6),
    [localizedIndex, query]
  );

  const resetAskState = () => {
    setAskState({ status: "idle", answer: null, errorCode: "" });
  };

  const handleAsk = async () => {
    if (query.trim().length < 4) {
      setAskState({ status: "error", answer: null, errorCode: "INVALID_QUESTION" });
      return;
    }

    // A tab can regain focus and be clicked before a storage event arrives.
    const accessToken = getCurrentAccessToken();
    if (!checkOwner()) return;
    setAskState({ status: "loading", answer: null, errorCode: "" });
    try {
      const answer = await askPartnerHub({
        question: query,
        language,
        candidateIds: askCandidateIds,
        accessToken,
      });
      setAskState({ status: "success", answer, errorCode: "" });
    } catch (error) {
      setAskState({
        status: "error",
        answer: null,
        errorCode: error?.code || "ASK_UNAVAILABLE",
      });
    }
  };

  const askErrorMessage = {
    AUTH_REQUIRED: "Ask Partner Hub is available after secure sign-in. Local search still works.",
    AUTH_UNAVAILABLE: "Ask Partner Hub is unavailable right now. Local search still works.",
    INVALID_QUESTION: "Please enter at least four characters.",
    PRIVATE_INPUT: "Remove names or contact details, then ask again.",
    PRIVATE_DATA_BLOCKED: "Remove account or profile information, then ask again.",
    RATE_LIMITED: "Too many questions right now. Please wait and try again.",
    UNSUPPORTED_REQUEST: "Ask a question about approved Partner Hub learning or maternal health data.",
    ASK_UNAVAILABLE: "Ask unavailable right now. Keep using local search or open a matching resource.",
  }[askState.errorCode] || "Ask unavailable right now. Keep using local search or open a matching resource.";

  const openResult = (result) => {
    if (result.kind === "lesson") onOpenLesson(result.moduleId, result.lessonId);
    if (result.kind === "guide") onOpenGuide(result.guideId);
    if (result.kind === "video") onOpenVideoHub(result.videoId);
    if (result.kind === "data") onOpenMaternalData(result.highlightId);
  };

  return (
    <section className="overflow-hidden [overflow-wrap:anywhere] rounded-[1.75rem] border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/90 dark:shadow-xl">
      <div className="bg-gradient-to-br from-white via-cyan-50/45 to-indigo-50/50 p-4 sm:p-6 dark:from-slate-800 dark:via-slate-800 dark:to-cyan-900/30">
        <div className="max-w-3xl">
          <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {tx("What do you need right now?")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tx("Find resources, lessons, guides, videos and maternal data.")}
          </p>
        </div>

        <div className="mt-5 max-w-3xl">
          <label htmlFor="partner-platform-search" className="sr-only">
            {tx("Search Partner Platform")}
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-[16px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 text-cyan-700 dark:text-cyan-300" strokeWidth={2} aria-hidden="true" />
            <input
              ref={input}
              id="partner-platform-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveFilter("all");
                setShowAllResults(false);
                resetAskState();
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setQuery("");
                  resetAskState();
                  event.preventDefault();
                }
              }}
              placeholder={tx("Try WIC or a ride")}
              autoComplete="off"
              className="h-14 w-full rounded-2xl border border-slate-300 bg-white pl-[48px] pr-[56px] text-base font-semibold text-slate-950 shadow-sm outline-none transition-colors placeholder:font-medium placeholder:text-slate-500 focus:border-cyan-800 focus:ring-2 focus:ring-cyan-800 dark:focus:border-cyan-200 dark:focus:ring-cyan-200 [&::-webkit-search-cancel-button]:appearance-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-400"
              aria-describedby="partner-search-status"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  resetAskState();
                  input.current?.focus();
                }}
                className="absolute right-[6px] top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label={tx("Clear search")}
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                {tx("Do not include names, email addresses, phone numbers, or account details.")}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAsk}
              disabled={!canAsk}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-cyan-700 px-3 py-2 text-sm font-bold text-cyan-800 enabled:hover:bg-cyan-50 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-600 dark:border-cyan-300 dark:text-cyan-200 dark:enabled:hover:bg-cyan-300/10 dark:disabled:border-slate-600 dark:disabled:text-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200"
            >
              {askState.status === "loading" ? (
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              {tx(askState.status === "loading" ? "Thinking..." : "Ask Partner Hub")}
            </button>
          </div>
        </div>

        <div aria-live="polite" aria-busy={askState.status === "loading"}>
          {askState.status === "error" && (
            <div role="alert" className="mt-4 flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-100">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="text-sm font-bold leading-relaxed">{tx(askErrorMessage)}</p>
            </div>
          )}

          {askState.status === "success" && askState.answer && (
            <article className={`mt-4 max-w-3xl rounded-2xl border p-4 sm:p-5 ${
              askState.answer.urgent
                ? "border-rose-300 bg-rose-50 dark:border-rose-400/30 dark:bg-rose-400/10"
                : "border-cyan-200 bg-white dark:border-cyan-400/25 dark:bg-slate-900"
            }`}>
              <p className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] ${
                askState.answer.urgent ? "text-rose-700 dark:text-rose-200" : "text-cyan-700 dark:text-cyan-300"
              }`}>
                {askState.answer.urgent ? (
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                {tx("Answer from Partner Hub")}
              </p>
              <p data-no-translate="true" className="mt-3 text-sm font-semibold leading-7 text-slate-800 dark:text-slate-100">
                {askState.answer.answer}
              </p>
              {askState.answer.citations.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    {tx("Sources")}
                  </p>
                  <div className="mt-2 grid gap-2">
                    {askState.answer.citations.map((citation) => (
                      <a
                        key={citation.id}
                        href={citation.href}
                        className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-black text-slate-800 transition hover:border-cyan-300 hover:text-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-200"
                      >
                        <span>{tx(citation.title)}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <p className="mt-4 text-xs font-bold leading-relaxed text-slate-500 dark:text-slate-400">
                {tx("Educational guidance only. Partner Hub does not diagnose.")}
              </p>
            </article>
          )}
        </div>

        <p id="partner-search-status" role="status" aria-live="polite" className="sr-only">
          {hasQuery ? `${results.length} ${tx("results")}` : ""}
        </p>

        {hasQuery && (
          <div className="mt-5" aria-label={tx("Search results")}>
            {allResults.length > 1 && <div className="flex flex-wrap gap-2 pb-2" role="group" aria-label={tx("Filter search results")}>
              {filters.map((filter) => {
                const count = filter.id === "all"
                  ? allResults.length
                  : allResults.filter((entry) => filter.id === "safety" ? entry.safety : entry.kind === filter.id).length;
                if (!count && filter.id !== activeFilter) return null;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => {
                      setActiveFilter(filter.id);
                      setShowAllResults(false);
                    }}
                    aria-pressed={activeFilter === filter.id}
                    className={`min-h-11 max-w-full rounded-full border px-4 py-2 text-xs font-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200 ${
                      activeFilter === filter.id
                        ? "border-slate-950 bg-slate-950 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950"
                        : "border-slate-300 bg-white text-slate-700 hover:border-cyan-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    }`}
                  >
                    {tx(filter.label)} {count}
                  </button>
                );
              })}
            </div>}
            {results.length ? (
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {(showAllResults ? results : results.slice(0, 4)).map((result) => (
                  <SearchResult
                    key={result.id}
                    result={result}
                    onSelect={openResult}
                    translateText={translateText}
                  />
                ))}
                {results.length > 4 && (
                  <button
                    type="button"
                    aria-expanded={showAllResults}
                    onClick={() => setShowAllResults((current) => !current)}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-black text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200 lg:col-span-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-200"
                  >
                    {tx(showAllResults ? "Show fewer results" : "Show more results")}
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
                <p className="font-black text-slate-950 dark:text-white">{tx("No matching content yet")}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {tx("Try a shorter phrase such as warning signs, labor support, postpartum, or Indiana data.")}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
