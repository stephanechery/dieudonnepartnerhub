import React, { useEffect, useId, useLayoutEffect, useRef } from 'react';
import { ChevronDown, Languages, X } from 'lucide-react';

// The public browser needs synchronous focus; static renders have no dialog to open.
const useDialogLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Native modal stacking lets a pack open above the mobile tools without
// disabling the result or losing the position of the button that opened it.
export default function GuideDialog({ title, closeLabel, onClose, children, className = '', reading = false, fallbackFocus }) {
  const ref = useRef(null);
  const titleId = useId();

  useDialogLayout(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    const selected = dialog.querySelector('[data-pack-focus]');
    (selected || dialog.querySelector('button')).focus({ preventScroll: true });
    selected?.scrollIntoView({ block: 'nearest' });
    return () => {
      dialog.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      // Expiry can replace the home button with a link in this same commit.
      // Wait for its ref, and never steal focus from a still-open draft.
      if (fallbackFocus) requestAnimationFrame(() => {
        const fallback = fallbackFocus.current || fallbackFocus;
        if (document.activeElement === document.body && fallback.isConnected) fallback.focus();
      });
    };
  }, []);

  const cycleFocus = event => {
    if (event.key !== 'Tab' || event.target.closest('dialog') !== ref.current) return;
    // Collapsed pack buttons are still in the DOM, but not in the tab order.
    const controls = Array.from(ref.current.querySelectorAll('button:enabled, a[href], summary, input:enabled, select:enabled, textarea:enabled, [tabindex="0"]'))
      .filter(control => control.getClientRects().length && control.closest('dialog') === ref.current);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey ? event.target === first : event.target === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  };

  return (
    <dialog
      ref={ref}
      className={'guide-dialog ' + className}
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={cycleFocus}
      onCancel={event => {
        // React bubbles cancel from a plan nested inside the mobile tools.
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <button type="button" aria-label={closeLabel} onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div
        className="guide-dialog-body"
        tabIndex={reading ? 0 : undefined}
        role={reading ? 'region' : undefined}
        aria-labelledby={reading ? titleId : undefined}
      >{children}</div>
    </dialog>
  );
}

// Keep the native picker and its keyboard behavior. Unlike the platform's
// single-line value, this visible copy can wrap on narrow, zoomed displays.
export function GuideSelect({ display, children, ...props }) {
  return (
    <span className="guide-selector">
      <span aria-hidden="true">{display}</span>
      <ChevronDown size={18} aria-hidden="true" />
      <select {...props}>{children}</select>
    </span>
  );
}

export function ConversationLanguage({ guide: { options, language, second, setSecond }, t }) {
  return (
    <label>
      <Languages aria-hidden="true" size={19} />
      {t('Also show in')}
      <GuideSelect display={options.find(option => option.code === second)?.label || t('One language')}
        value={second} onChange={event => setSecond(event.target.value)}>
        <option value="">{t('One language')}</option>
        {options.filter(option => option.code !== language).map(({ code, label }) => (
          <option key={code} lang={code} value={code}>{label}</option>
        ))}
      </GuideSelect>
    </label>
  );
}

// Safari does not always focus a button when it is tapped.
export const openFromButton = action => event => {
  event.currentTarget.focus({ preventScroll: true });
  action();
};
