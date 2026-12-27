import React, { useId, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Native modal stacking lets a pack open above the mobile tools without
// disabling the result or losing the position of the button that opened it.
export default function GuideDialog({ title, closeLabel, onClose, children, className = '', reading = false }) {
  const ref = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    const selected = dialog.querySelector('[data-pack-focus]');
    (selected || dialog.querySelector('button')).focus({ preventScroll: true });
    selected?.scrollIntoView({ block: 'nearest' });
    return () => {
      dialog.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  const cycleFocus = event => {
    if (event.key !== 'Tab' || event.target.closest('dialog') !== ref.current) return;
    // Collapsed pack buttons are still in the DOM, but not in the tab order.
    const controls = Array.from(ref.current.querySelectorAll('button:enabled, a[href], summary, textarea, [tabindex="0"]'))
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

// Safari does not always focus a button when it is tapped.
export const openFromButton = action => event => {
  event.currentTarget.focus({ preventScroll: true });
  action();
};
