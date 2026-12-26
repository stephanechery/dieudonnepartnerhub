// Scoped to one mounted dashboard. The history entry contains just a key;
// text, open disclosures, and focus targets stay in this short-lived map.
export function createVisitCache() {
  const entries = new Map();
  return {
    open(key) {
      const prior = entries.get(key);
      return prior ? { ...prior, returning: true } : { values: new Map(), returning: false };
    },
    remember(key, snapshot) {
      entries.delete(key);
      entries.set(key, snapshot);
      if (entries.size > 32) entries.delete(entries.keys().next().value);
    },
  };
}

// Leave modified clicks, other apps, downloads and external actions native.
export function dashboardDestination(event, origin) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey) return null;
  const link = event.target.closest("a[href]");
  if (!link || link.target || link.hasAttribute("download") || link.origin !== origin) return null;
  if (!/^\/partner-dashboard\/(resources|guides|maternal-data)(\/|$)/.test(link.pathname)) return null;
  return link.pathname + link.search + link.hash;
}
