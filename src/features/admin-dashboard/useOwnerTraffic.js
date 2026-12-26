import { useEffect, useState } from "react";
import { getCurrentAccessToken, getCurrentSession } from "../partner-dashboard/services/authService";

async function requestTraffic(owner, range, signal) {
  const token = getCurrentAccessToken();
  if (!token || getCurrentSession()?.uid !== owner) return { status: "restricted" };
  try {
    const response = await fetch("/api/owner-traffic?range=" + encodeURIComponent(range), {
      headers: { Authorization: "Bearer " + token },
      cache: "no-store", credentials: "omit", mode: "same-origin", redirect: "error",
      referrerPolicy: "no-referrer", signal,
    });
    if (response.status === 401 || response.status === 403) return { status: "restricted" };
    const report = await response.json();
    if (response.ok && report?.code === "report_not_configured") return { status: "external" };
    if (response.ok && report?.range === range && Number.isSafeInteger(report.pageviews) &&
      Number.isSafeInteger(report.visitors) && report.visitors >= 0 && report.visitors <= report.pageviews &&
      Date.parse(report.since) <= Date.parse(report.until)) return { status: "ready", report };
  } catch {
    // Do not surface provider or authentication errors in the report.
  }
  return { status: "unavailable" };
}

export function useOwnerTraffic(owner, range, refreshKey) {
  const [snapshot, setSnapshot] = useState(null);
  useEffect(() => {
    if (!owner) {
      setSnapshot(null);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    const finish = result => {
      if (signal.aborted) return;
      if (getCurrentSession()?.uid !== owner) result = { status: "restricted" };
      setSnapshot(previous => {
        const retained = previous?.owner === owner && previous.range === range ? previous.report : null;
        if (result.status === "unavailable" && retained) return { owner, range, status: "stale", report: retained };
        return { owner, range, ...result };
      });
    };
    const changedSession = () => {
      if (getCurrentSession()?.uid !== owner) {
        controller.abort();
        window.clearTimeout(timer);
        setSnapshot({ owner, range, status: "restricted" });
      }
    };
    window.addEventListener("storage", changedSession);
    window.addEventListener("pageshow", changedSession);
    setSnapshot(previous => ({ owner, range, status: "loading",
      report: previous?.owner === owner && previous.range === range ? previous.report : null }));
    const timer = window.setTimeout(() => {
      finish({ status: "unavailable" });
      controller.abort();
    }, 13_000);
    requestTraffic(owner, range, signal).then(finish).finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      window.removeEventListener("storage", changedSession);
      window.removeEventListener("pageshow", changedSession);
    };
  }, [owner, range, refreshKey]);

  if (!owner) return { status: "restricted" };
  return snapshot?.owner === owner && snapshot.range === range ? snapshot : { status: "loading" };
}
