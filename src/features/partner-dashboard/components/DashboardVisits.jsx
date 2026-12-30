import React, { createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createVisitCache, dashboardDestination } from "../utils/dashboardVisits";

const Visit = createContext(null);

export function useVisitState(name, initial) {
  const visit = useContext(Visit);
  const [value, setValue] = useState(() => visit?.values.has(name)
    ? visit.values.get(name)
    : typeof initial === "function" ? initial() : initial);
  useLayoutEffect(() => {
    visit?.values.set(name, value);
  }, [visit, name, value]);
  return [value, setValue];
}

export function useReturningVisit() {
  return Boolean(useContext(Visit)?.returning);
}

function controlKey(node) {
  return node?.dataset.returnId || node?.getAttribute("href") || node?.id || "";
}

export default function DashboardVisits({ visitKey, pathname, navigate, embedded, children }) {
  const [cache] = useState(createVisitCache);
  const container = useRef(null);
  const key = embedded ? pathname : visitKey;
  const visit = useMemo(() => cache.open(key), [cache, key]);

  useLayoutEffect(() => {
    if (embedded) return;
    const node = container.current;
    let frame;
    if (visit.returning) {
      const details = node.querySelectorAll("details");
      for (const index of visit.openDetails) {
        if (details[index]) details[index].open = true;
      }
      frame = requestAnimationFrame(() => {
        // On return a newly completed lesson may now live in the review disclosure.
        if (visit.focus?.startsWith("lesson-")) {
          const previous = [...node.querySelectorAll("details.lp-reviewed [data-return-id]")]
            .find(item => controlKey(item) === visit.focus);
          if (previous) previous.closest("details").open = true;
        }
        const target = visit.focus ? [...node.querySelectorAll("[data-return-id], a[href], button[id], select[id]")]
          .find(item => controlKey(item) === visit.focus && item.getClientRects().length) : null;
        target?.focus({ preventScroll: true });
        const top = target && visit.offset != null
          ? window.scrollY + target.getBoundingClientRect().top - visit.offset : visit.scrollY;
        window.scrollTo({ top, behavior: "instant" });
        if (target) {
          const rect = target.getBoundingClientRect();
          const dock = document.querySelector("[data-platform-dock]")?.getBoundingClientRect();
          const bottom = dock?.height ? dock.top : window.innerHeight;
          if (rect.top < 0 || rect.bottom > bottom) {
            target.scrollIntoView({ block: "center", behavior: "instant" });
          }
        }
      });
    }
    return () => {
      cancelAnimationFrame(frame);
      const openDetails = [...node.querySelectorAll("details")].flatMap((item, i) => item.open ? [i] : []);
      cache.remember(key, { values: visit.values, focus: visit.focus, offset: visit.offset, scrollY: window.scrollY, openDetails });
    };
  }, [cache, embedded, key, visit]);

  const handleLink = event => {
    if (embedded) return;
    const destination = dashboardDestination(event, window.location.origin);
    if (!destination) return;
    event.preventDefault();
    navigate(destination);
  };

  // The guide reader manages chapter changes and unsaved progress itself.
  const pageKey = pathname.startsWith("/partner-dashboard/guides/") ? "reader" : key;
  return <Visit.Provider value={visit}>
    <div ref={container} key={pageKey} className="pb-28 md:pb-0"
      onClickCapture={event => {
        if (!event.currentTarget.contains(event.target)) return;
        const control = event.target.closest("a, button, [data-return-id]");
        visit.focus = controlKey(control);
        visit.offset = control?.getBoundingClientRect().top;
      }}
      onClick={handleLink}>
      {children}
    </div>
  </Visit.Provider>;
}
