import React from "react";
import { ArrowRight, LifeBuoy, MessageCircle, ShieldAlert } from "lucide-react";
import { connectionsFor, practice } from "../data/partnerConnections";
import PreparationSheetButton from "./PreparationSheetButton";
import { preparationSheetForChapter } from "./preparationSheetMapping";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200";
const link = `flex min-h-12 items-center justify-between gap-3 rounded-lg py-2 text-sm font-bold text-cyan-800 hover:underline dark:text-cyan-200 ${focus}`;

export default function GuideConnections({ guideId, sectionId, language, translateText: tx, children }) {
  const { pathway, contact } = connectionsFor(guideId, sectionId);
  const example = practice[sectionId];
  const sheetPath = preparationSheetForChapter(guideId, sectionId);
  return (
    <div className="space-y-4 [&_article]:mb-0" data-chapter={sectionId}>
      {sectionId === "when-it-gets-hard" && (
        <section className="rounded-xl border-l-4 border-amber-600 bg-amber-50 p-4 text-slate-900 dark:border-amber-300 dark:bg-amber-400/10 dark:text-slate-50">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <ShieldAlert aria-hidden="true" className="h-5 w-5 shrink-0" />{tx("Urgent warning signs")}
          </h3>
          <p className="mt-2 max-w-prose font-bold">{tx("Get medical care immediately for urgent warning signs. In the U.S., call 911 if anyone is in immediate danger.")}</p>
          <p className="mt-2 max-w-prose">{tx("Do not wait with chest pain, trouble breathing, seizure, severe headache, vision changes, heavy bleeding, fainting, or thoughts of self-harm.")}</p>
        </section>
      )}
      {children}
      <div key={sectionId} data-no-translate="true" className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-4 py-1 text-slate-900 dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
        {example && (
          <section className="pt-3">
            <h3 className="flex items-center gap-2 font-bold">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />{tx("Try saying it out loud")}
            </h3>
            <p className="mt-2 max-w-prose leading-relaxed">{tx(example.scene)}</p>
            <details>
              <summary className={`min-h-12 cursor-pointer rounded-lg py-3 text-sm font-bold text-cyan-800 dark:text-cyan-200 ${focus}`}>{tx("One way to respond")}</summary>
              <blockquote className="mb-4 max-w-prose border-l-4 border-cyan-600 pl-3 leading-relaxed dark:border-cyan-300">{tx(example.example)}</blockquote>
            </details>
          </section>
        )}
        {sheetPath && <PreparationSheetButton pathId={sheetPath} language={language} translateText={tx} className="w-full justify-start" />}
        {pathway && (
          <a href={`/partner-dashboard/resources/path-${pathway.id}`} className={link}>
            <span>{tx(pathway.title)}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        )}
        {contact && (
          <a href={contact.href} className={link}>
            <LifeBuoy aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="flex-1">{tx(contact.title)}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
