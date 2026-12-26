import { PUBLIC_ORIGIN, publicPaths, safeReferrer } from "./trafficScope.js";

function eligiblePath(browser) {
  try {
    const { location, navigator, document } = browser;
    if (!publicPaths.has(location.pathname) || location.href !== PUBLIC_ORIGIN + location.pathname) return null;
    if (navigator.globalPrivacyControl || [navigator.doNotTrack, browser.doNotTrack, navigator.msDoNotTrack]
      .some(value => value === "1" || value === "yes" || value === 1)) return null;
    if (!safeReferrer(document.referrer)) return null;
    // Only check presence. Never parse, pass or clear session or attribution data.
    for (const key of ["dph_session_v2", "dph_session_v1", "__va_attribution"]) {
      if (browser.localStorage.getItem(key) !== null) return null;
    }
    return location.pathname;
  } catch {
    return null;
  }
}

// Capture eligibility before any auth redirect cleanup. A private, tagged or
// opted-out entry cannot turn into a tracked visit when its URL later changes.
export function publicVisit(browser, loadSdk = () => import("@vercel/analytics")) {
  const path = eligiblePath(browser);
  let requested = false;
  return () => {
    if (!path || requested || path !== eligiblePath(browser)) return;
    const { document } = browser;
    let mounted = true;
    const current = () => mounted && !document.prerendering &&
      document.visibilityState === "visible" && path === eligiblePath(browser);

    async function send() {
      if (!current() || requested) return;
      try {
        const { inject, pageview } = await loadSdk();
        if (!current() || requested) return;
        requested = true;
        const canonical = publicPaths.get(path);
        let pending = true;
        inject({
          mode: "production",
          disableAutoTrack: true,
          beforeSend(event) {
            // The provider may process its queue after navigation or sign-in.
            if (!pending || !current() || event.type !== "pageview" || event.url !== PUBLIC_ORIGIN + path) return null;
            pending = false;
            return { type: "pageview", url: PUBLIC_ORIGIN + canonical };
          },
        });
        pageview({ route: canonical, path });
      } catch {
        // A blocked analytics client must not affect page navigation.
      }
    }

    document.addEventListener("visibilitychange", send);
    send();
    return () => {
      mounted = false;
      document.removeEventListener("visibilitychange", send);
    };
  };
}

export const measurePublicVisit = import.meta.env?.PROD && typeof window !== "undefined"
  ? publicVisit(window)
  : () => {};
