const BLOCKED_SUPABASE_PROJECT_REFS = new Set(["dnpefwnzwzfqpnqyuiof"]);

export const getSupabaseConfig = (env) => {
  const url = String(env.VITE_SUPABASE_URL || "").trim();
  const anonKey = String(env.VITE_SUPABASE_ANON_KEY || "").trim();
  if (!url || !anonKey) return null;

  try {
    const parsed = new URL(url);
    const projectRef = parsed.hostname.split(".")[0] || "";
    if (
      parsed.protocol !== "https:" ||
      !parsed.hostname.endsWith(".supabase.co") ||
      BLOCKED_SUPABASE_PROJECT_REFS.has(projectRef)
    ) {
      return null;
    }
    return { url: parsed.origin, anonKey };
  } catch {
    return null;
  }
};
