import { isOwnerEmail } from "../src/features/partner-dashboard/utils/ownerEmail.js";
import { PUBLIC_ORIGIN } from "../src/features/public-pages/trafficScope.js";
import { getSupabaseConfig } from "../src/server/partnerAuthConfig.js";
import { isPartnerProject, publicTrafficReport } from "../src/server/publicTrafficReport.js";

async function verifyOwner(authorization, env, fetchImpl) {
  if (typeof authorization !== "string" || !/^Bearer [^\s,]{1,8192}$/i.test(authorization)) return 401;
  const config = getSupabaseConfig(env);
  if (!config) return 503;
  try {
    const response = await fetchImpl(config.url + "/auth/v1/user", {
      headers: { apikey: config.anonKey, Authorization: authorization },
      redirect: "error", cache: "no-store", signal: AbortSignal.timeout(4_000),
    });
    if (!response.ok) return response.status >= 500 ? 503 : 401;
    const identity = await response.json();
    // Never use browser profile roles, mutable metadata or a caller-supplied email.
    if (!identity?.id || identity.is_anonymous || typeof identity.email !== "string" ||
      !identity.email_confirmed_at || !isOwnerEmail(identity.email, env.VITE_ADMIN_EMAILS)) return 403;
    return 200;
  } catch {
    return 503;
  }
}

export function createOwnerTrafficHandler({ env = process.env, fetchImpl = fetch, now = Date.now } = {}) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Robots-Tag", "noindex");
    const fail = status => res.status(status).json({ code: "unavailable" });
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      return fail(405);
    }
    const headers = req.headers;
    if ("https://" + headers.host !== PUBLIC_ORIGIN || (headers.origin && headers.origin !== PUBLIC_ORIGIN) ||
      (headers["sec-fetch-site"] && headers["sec-fetch-site"] !== "same-origin") ||
      env.VERCEL_ENV !== "production" || !isPartnerProject(env.VERCEL_PROJECT_ID)) return fail(403);

    const { range } = req.query || {};
    if (!["7d", "14d", "30d", "all"].includes(range) || Object.keys(req.query).length !== 1) return fail(400);
    const status = await verifyOwner(headers.authorization, env, fetchImpl);
    if (status !== 200) return fail(status);
    const token = env.PARTNER_HUB_ANALYTICS_TOKEN?.trim();
    if (!token) return res.status(200).json({ code: "report_not_configured" });
    try {
      const report = await publicTrafficReport({ range, now: now(), token, fetchImpl });
      return res.status(200).json(report);
    } catch {
      return fail(503);
    }
  };
}

export default createOwnerTrafficHandler();
