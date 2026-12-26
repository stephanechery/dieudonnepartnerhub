import { useCallback, useLayoutEffect, useState } from "react";
import { getCurrentSession } from "../services/authService";

// The signed-in identity belongs to the provider. A different tab can end or
// replace that session while this dashboard is still mounted, even in bfcache.
export default function useVisitOwner(user) {
  const [changed, setChanged] = useState(false);
  const checkOwner = useCallback(() => {
    if (!user) return false;
    const current = getCurrentSession();
    const matches = Boolean(current?.uid) && current.uid === user.uid && current.provider === user.provider;
    if (!matches) setChanged(true);
    return matches;
  }, [user]);

  useLayoutEffect(() => {
    if (!user || changed) return;
    const events = ["storage", "pageshow", "focus", "popstate"];
    for (const name of events) window.addEventListener(name, checkOwner);
    document.addEventListener("visibilitychange", checkOwner);
    checkOwner();
    return () => {
      for (const name of events) window.removeEventListener(name, checkOwner);
      document.removeEventListener("visibilitychange", checkOwner);
    };
  }, [user, changed, checkOwner]);

  return { changed, checkOwner };
}
