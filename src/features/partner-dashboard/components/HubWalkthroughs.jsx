import React, { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight, CirclePlay, ListVideo, Monitor, Smartphone, X } from "lucide-react";
import { walkthroughs, walkthroughSource } from "../data/walkthroughs";
import "./HubWalkthroughs.css";

const formats = [
  { id: "mobile", name: "Mobile", Icon: Smartphone },
  { id: "desktop", name: "Desktop", Icon: Monitor },
];

function Film({ topic, format, tx }) {
  const [failed, setFailed] = useState(false);
  const source = walkthroughSource(topic, format);
  const transcript = format === "desktop" && topic.desktopTranscript
    ? topic.desktopTranscript
    : topic.transcript;

  return (
    <div className="min-w-0">
      <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950">
        {failed ? (
          <div role="alert" className="p-6 text-center text-sm text-slate-100">
            <p>{tx("This video could not load. You can still read the transcript below.")}</p>
            <button type="button" onClick={() => setFailed(false)} className="mt-3 min-h-11 rounded-xl bg-cyan-200 px-5 font-bold text-slate-950">
              {tx("Retry video")}
            </button>
          </div>
        ) : (
          <video
            className="walkthrough-film"
            width={format === "mobile" ? 1080 : 1920}
            height={format === "mobile" ? 1920 : 1080}
            aria-label={tx(topic.title)}
            poster={source + ".jpg"}
            src={source + ".mp4"}
            onError={() => setFailed(true)}
            controls playsInline preload="metadata"
          >
            {/* The published pictures already show captions. Keep the optional track off by default. */}
            <track kind="captions" src={source + ".vtt"} srcLang="en" label="English" />
          </video>
        )}
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-slate-300">
        {tx("James narrates in English with an AI voice. English captions are on screen.")}
      </p>
      <details className="mt-1">
        <summary className="cursor-pointer rounded-lg py-3 text-sm font-bold text-cyan-800 dark:text-cyan-200">
          {tx("English transcript")}
        </summary>
        <p lang="en" className="max-w-prose pb-3 text-base leading-7">{transcript}</p>
      </details>
    </div>
  );
}

export default function HubWalkthroughs({
  tx,
  matches = walkthroughs,
  inLibrary = false,
  searching = false,
}) {
  const dialog = useRef(null);
  const titleId = useId();
  const [current, setCurrent] = useState(null);
  const [format, setFormat] = useState(null);

  function choose(topic) {
    setFormat(previous => previous || (window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop"));
    setCurrent(topic);
    const panel = dialog.current;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  }

  useEffect(() => {
    if (!inLibrary) return;
    function openLink() {
      if (new URLSearchParams(window.location.search).has("video")) return;
      const topic = walkthroughs.find(item => window.location.hash === "#walkthroughs/" + item.id);
      if (topic || window.location.hash === "#walkthroughs") choose(topic || walkthroughs[0]);
    }
    openLink();
    window.addEventListener("hashchange", openLink);
    return () => window.removeEventListener("hashchange", openLink);
  }, [inLibrary]);

  function dismiss() {
    setCurrent(null);
    if (inLibrary && (window.location.hash === "#walkthroughs" ||
      walkthroughs.some(item => window.location.hash === "#walkthroughs/" + item.id))) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }

  return (
    <div data-no-translate="true" className="hub-walkthroughs">
      {matches.length > 0 && !searching && (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => choose(matches[0])}
          className="flex w-full items-center gap-3 rounded-2xl border border-cyan-200 bg-gradient-to-r from-cyan-50 to-white p-3 text-left text-slate-950 transition hover:border-cyan-600 sm:gap-4 sm:px-4 dark:border-cyan-800 dark:from-cyan-950 dark:to-slate-800 dark:text-white dark:hover:border-cyan-400"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-800 text-white dark:bg-cyan-200 dark:text-slate-900">
            <ListVideo aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-extrabold leading-tight">{tx("Partner Hub walkthroughs")}</span>
            <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">{tx("6 videos, each under a minute")}</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-cyan-800 dark:text-cyan-200" aria-hidden="true" />
        </button>
      )}
      {matches.length > 0 && searching && (
        <section>
          <h2 className="mb-2 font-bold">{tx("Partner Hub walkthroughs")}</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {matches.map(topic => (
              <button type="button" key={topic.id} aria-haspopup="dialog" onClick={() => choose(topic)}
                className="flex min-h-12 items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-50 p-3 text-left text-sm font-bold text-cyan-950 hover:border-cyan-700 dark:border-cyan-700 dark:bg-cyan-950 dark:text-cyan-100">
                <CirclePlay className="h-5 w-5 shrink-0" aria-hidden="true" />
                {tx(topic.title)}
              </button>
            ))}
          </div>
        </section>
      )}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={dismiss}
        onClick={event => {
          if (event.target !== dialog.current) return;
          const bounds = dialog.current.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current.close();
        }}
        className="walkthrough-dialog rounded-3xl bg-white text-slate-950 shadow-2xl backdrop:bg-slate-950/75 dark:bg-slate-900 dark:text-slate-50"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 dark:border-slate-700 dark:bg-slate-900">
          <h2 id={titleId} className="text-base font-extrabold sm:text-lg">{tx("Partner Hub walkthroughs")}</h2>
          <button type="button" aria-label={tx("Close walkthroughs")} onClick={() => dialog.current.close()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            <X aria-hidden="true" />
          </button>
        </header>
        {current && (
          <div className="grid items-start gap-3 p-3 sm:p-5 md:grid-cols-[minmax(13rem,30%)_minmax(0,1fr)] md:gap-5">
            <ol className="hidden space-y-1 md:block">
              {walkthroughs.map((topic, i) => (
                <li key={topic.id}>
                  <button type="button" onClick={() => choose(topic)} aria-current={current === topic ? "true" : undefined}
                    className={`flex min-h-14 w-full items-center gap-3 rounded-xl p-3 text-left text-sm font-bold ${current === topic
                      ? "bg-cyan-800 text-white dark:bg-cyan-200 dark:text-slate-950"
                      : "bg-slate-50 hover:bg-cyan-50 dark:bg-slate-800 dark:hover:bg-cyan-950"}`}>
                    <span className="text-xs tabular-nums" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">{tx(topic.title)}</span>
                    <span className="text-xs font-medium tabular-nums">0:{topic.seconds}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="relative min-w-0 md:hidden">
              <select value={current.id} aria-label={tx("Choose a walkthrough")}
                className="h-12 w-full min-w-0 truncate rounded-xl border border-cyan-600 bg-cyan-50 px-2 text-base font-bold text-cyan-950 dark:bg-cyan-950 dark:text-white"
                onChange={event => choose(walkthroughs.find(item => item.id === event.target.value))}>
                {walkthroughs.map((topic, i) => <option key={topic.id} value={topic.id}>{i + 1}. {tx(topic.title)}</option>)}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-3.5 h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 aria-live="polite" className="sr-only min-w-0 flex-1 text-lg font-bold md:not-sr-only md:basis-48">{tx(current.title)}</h3>
                <div role="group" aria-label={tx("Screen size")} className="flex w-full flex-wrap rounded-xl bg-slate-100 p-1 md:w-auto dark:bg-slate-800">
                  {formats.map(({ id, name, Icon }) => (
                    <button type="button" key={id} onClick={() => setFormat(id)} aria-pressed={format === id}
                      className={`flex min-h-11 flex-auto items-center justify-center gap-2 whitespace-nowrap rounded-lg px-2 text-sm font-bold sm:px-3 ${format === id
                        ? "bg-white text-cyan-900 shadow-sm dark:bg-cyan-200 dark:text-slate-950"
                        : "text-slate-600 hover:text-cyan-800 dark:text-slate-200"}`}>
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {tx(name)}
                    </button>
                  ))}
                </div>
              </div>
              <Film key={current.id + format} topic={current} format={format} tx={tx} />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
