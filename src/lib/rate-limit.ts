/**
 * A small brake on form spam, counted in memory on each server instance. It
 * stops one address hammering a form; it is not shared between instances, so
 * a large distributed attack still needs a rate limit rule in Vercel's firewall.
 */
const hits = new Map<string, number[]>();
const MAX_KEYS = 5000;

/** Vercel sets x-forwarded-for itself, so a visitor can't forge it there. */
export function clientAddress(forwardedFor: string | null | undefined): string {
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

/** Counts one attempt, and says whether this address is over the limit. */
export function overLimit(
  form: string,
  address: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
): boolean {
  const now = Date.now();
  const key = `${form}:${address}`;
  const recent = (hits.get(key) ?? []).filter((at) => now - at < windowMs);
  if (recent.length >= limit) return true;

  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    // Map keeps insertion order, so the first key is the least recently used.
    const oldest = hits.keys().next().value;
    if (oldest !== undefined) hits.delete(oldest);
  }
  return false;
}
