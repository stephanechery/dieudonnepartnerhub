import React, { useRef, useState } from "react";
import { Printer } from "lucide-react";
import PreparationSheet from "./PreparationSheet";
import { supportPathways, preparationPacks } from "../data/supportPathways";
import { maternalHealthHighlights } from "../data/maternalHealthData";
import { resourceSections } from "../data/resourcesDashboard";
import { preparationSheetPaths } from "./preparationSheetMapping";

const resourcesById = new Map(resourceSections.flatMap(section => section.resources).map(item => [item.id, item]));

// Only these existing preparation packs are eligible; urgent pathways never print.
export default function PreparationSheetButton({ pathId, language = "en", translateText: tx, className = "" }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const active = preparationSheetPaths.includes(pathId)
    ? supportPathways.find(path => path.id === pathId) : null;
  const pack = preparationPacks[pathId];
  const evidence = maternalHealthHighlights.find(item => item.id === active?.evidenceId);
  if (!active || !pack || !evidence) return null;
  const resources = active.resources.map(id => resourcesById.get(id)).filter(Boolean);
  const close = () => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };
  return <>
    <button ref={triggerRef} type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={`inline-flex min-h-12 items-center gap-2 rounded-lg py-2 text-left text-sm font-bold text-cyan-800 hover:underline dark:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 dark:focus-visible:outline-cyan-200 ${className}`}>
      <Printer aria-hidden="true" className="h-4 w-4 shrink-0" />
      {tx("Printable preparation sheet")}
    </button>
    {open && <PreparationSheet active={active} pack={pack} evidence={evidence} resources={resources} translateText={tx} language={language} onClose={close} />}
  </>;
}
