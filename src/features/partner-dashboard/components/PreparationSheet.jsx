import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { preparationPrompts } from "../data/preparationPrompts";
import "./preparationPrint.css";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700";
const link = `flex min-h-11 items-center rounded-sm text-cyan-800 underline [overflow-wrap:anywhere] ${focus}`;

// Only approved catalog content enters this sheet. No profile or saved state.
export default function PreparationSheet({ active, pack, evidence, resources, translateText: tx, language = "en", onClose }) {
  const dialogRef = useRef(null);
  const copy = preparationPrompts[language] || preparationPrompts.en;
  const prompt = copy[active.id];
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);
  return createPortal(<div className="preparation-print-root">
    <dialog ref={dialogRef} onCancel={onClose} onClose={onClose} aria-labelledby="preparation-sheet-title" lang={language} className="preparation-sheet m-auto max-h-[90dvh] w-[calc(100%-24px)] [overflow-wrap:anywhere] max-w-2xl flex-col overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-950/60 open:flex">
      <div className="preparation-print-controls flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-[12px] sm:px-8">
        <button type="button" onClick={() => window.print()} className={`min-h-11 min-w-0 flex-[1_1_8rem] rounded-lg bg-cyan-800 px-[10px] sm:flex-none py-2 text-sm font-bold text-white ${focus}`}>{tx("Print or save PDF")}</button>
        <button type="button" autoFocus onClick={onClose} className={`min-h-11 min-w-0 flex-[1_1_7rem] rounded-lg px-[8px] sm:flex-none py-2 text-sm font-semibold text-slate-700 ${focus}`}>{tx("Close preview")}</button>
      </div>
      <div role="region" aria-label={tx("Printable preparation sheet")} tabIndex={0} className="preparation-content min-h-[min(35dvh,12rem)] overflow-y-auto overscroll-contain p-[16px] text-sm leading-relaxed focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan-700 sm:p-8">
        <p className="text-xs font-bold tracking-widest text-cyan-800">DIEUDONNE PARTNER HUB</p>
        <h2 id="preparation-sheet-title" className="mt-2 text-xl font-bold sm:text-2xl">{tx(pack.sheetTitle || active.title)}</h2>
        <p className="mt-2">{tx(pack.intro)}</p>
        <section className="mt-5 border-l-2 border-cyan-700 pl-4">
          <h3 className="font-bold">{tx("Try asking")}</h3>
          <p className="mt-1 text-lg font-semibold">{tx(pack.prompt)}</p>
        </section>
        <section className="mt-5">
          <h3 className="font-bold">{copy.practice}</h3>
          <p className="mt-1">{prompt.situation}</p>
          <p className="mt-1 font-semibold text-cyan-900">{prompt.question}</p>
        </section>
        <section className="mt-5">
          <h3 className="font-bold">{copy.agreement}</h3>
          {prompt.lines.map(label => <p key={label} className="mt-2 text-slate-700">
            {label}<span aria-hidden="true" className="block h-8 border-b border-slate-500" />
          </p>)}
        </section>
        <section className="mt-5">
          <h3 className="font-bold">{tx("Preparation checklist")}</h3>
          <ul className="mt-2">{pack.checklist.map(step => <li key={step} className="flex items-start gap-3 py-1">
            <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 rounded-sm border border-slate-500" />
            <span>{tx(step)}</span>
          </li>)}</ul>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">{tx("Use this sheet for a conversation, not as a medical readiness score.")}</p>
          {active.id === "advocacy" && <p className="mt-2 text-xs font-bold">{tx("Get medical care immediately for urgent warning signs. In the U.S., call 911 if anyone is in immediate danger.")}</p>}
        </section>
        <section className="mt-5 border-t border-slate-200 pt-4">
          <h3 className="font-bold">{tx("Relevant help")}</h3>
          <ul className="preparation-help">{resources.map(resource => <li key={resource.id} className="mt-2">
            <span className="font-semibold">{tx(resource.title)}</span>
            <div>{resource.actions.map(action => {
              const href = action.href.startsWith("/") ? `https://www.dieudonnepartnerhub.org${action.href}` : action.href;
              return <a key={href} href={href} className={link}>{action.kind === "call" || action.kind === "text" ? tx(action.label) : href}</a>;
            })}</div>
          </li>)}</ul>
        </section>
        <section className="mt-5 border-t border-slate-200 pt-4">
          <h3 className="font-bold">{tx("Source details")}</h3>
          <p className="mt-1">{tx(evidence.source.label)}</p>
          <a className={link} href={evidence.source.href}>{evidence.source.href}</a>
        </section>
        <p className="mt-5 text-xs leading-relaxed text-slate-600">{tx("Partner Hub provides educational guidance, not diagnosis or a complete service directory. Confirm local contacts and eligibility with the responsible organization.")}</p>
      </div>
    </dialog>
  </div>, document.body);
}
