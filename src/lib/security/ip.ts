import "server-only";
import { createHash } from "node:crypto";

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(headers: Headers) {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}

/** We never store raw IPs — only a salted hash, used for rate limiting. */
export function hashIp(ip: string) {
  const salt = process.env.INQUIRY_SERVER_SECRET ?? "velora";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}
