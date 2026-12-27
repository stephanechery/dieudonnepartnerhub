import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import GuideDialog, { openFromButton } from './GuideDialog';

export function GuideSheet({ icon: Icon, label, title, closeLabel, children }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    // Close the compact sheet when a resize reveals the desktop pane.
    const observer = new ResizeObserver(() => {
      if (!trigger.current?.offsetWidth) setOpen(false);
    });
    observer.observe(trigger.current);
    return () => observer.disconnect();
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openFromButton(() => setOpen(true))}
      >
        <Icon size={20} aria-hidden="true" />{label}<ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <GuideDialog title={title} closeLabel={closeLabel} onClose={() => setOpen(false)}>
          {children(() => setOpen(false))}
        </GuideDialog>
      )}
    </>
  );
}

export default function MainGuideMobilePathNav({ translateText: t, children }) {
  return (
    <GuideSheet icon={BookOpen} label={t('Guide')} title={t('Choose a stage')} closeLabel={t('Close stage chooser')}>
      {children}
    </GuideSheet>
  );
}
