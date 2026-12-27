import React, { useId, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Native modal stacking lets a pack open above the mobile tools without
// disabling the result or losing the position of the button that opened it.
export default function GuideDialog({ title, closeLabel, onClose, children, className = '' }) {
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
    if (event.key !== 'Tab') return;
    const controls = ref.current.querySelectorAll('button:enabled, a[href]');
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
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <button type="button" aria-label={closeLabel} onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="guide-dialog-body">{children}</div>
    </dialog>
  );
}

// Safari does not always focus a button when it is tapped.
export const openFromButton = action => event => {
  event.currentTarget.focus({ preventScroll: true });
  action();
};
