export const PUBLIC_ORIGIN = "https://www.dieudonnepartnerhub.org";
export const publicPaths = new Map([
  ["/", "/"],
  ["/organizations", "/organizations"],
  ["/organizations/", "/organizations"],
  ["/partner-orgs", "/organizations"],
  ["/partner-orgs/", "/organizations"],
]);

// The provider's first view can include document.referrer. Accept only a known
// public origin with no path or parameters, never an arbitrary referring URL.
const sources = new Map([
  ["Search", ["google.com", "www.google.com", "bing.com", "www.bing.com", "duckduckgo.com", "search.yahoo.com"]],
  ["Social", ["facebook.com", "www.facebook.com", "m.facebook.com", "l.facebook.com",
    "instagram.com", "www.instagram.com", "l.instagram.com", "www.linkedin.com", "linkedin.com", "t.co"]],
  ["Foundation", ["www.dieudonnefoundation.org", "dieudonnefoundation.org"]],
]);

export function referralCategory(hostname) {
  if (!hostname) return "Direct or unknown";
  for (const [label, hosts] of sources) {
    if (hosts.includes(hostname)) return label;
  }
  return "Other";
}

export function safeReferrer(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    if (url.origin === PUBLIC_ORIGIN) {
      return publicPaths.has(url.pathname) && value === PUBLIC_ORIGIN + url.pathname;
    }
    return value === "https://" + url.hostname + "/" && referralCategory(url.hostname) !== "Other";
  } catch {
    return false;
  }
}
