// Existing private/operational URLs are still sent by notification emails and
// payment returns. They stay available, outside podcast navigation and search.
const OPERATIONAL = new Set([
  "home",
  "join",
  "find",
  "track",
  "auth",
  "account",
  "bookings",
  "student-dashboard",
  "student-account",
  "student-job",
  "accepted",
  "verify-helper",
  "household-admin",
  "helpers",
  "helper",
  "privacy",
  "terms",
  "cover",
  "safety",
  "helper-terms",
]);
// 10 Dec 2026 (Ayush): the web booking product is retired. Nobody has signed in
// since 29 July and its background jobs are off. On the web only the legal pages
// and the sign-in return still open; every other old URL goes to the podcast.
// The packaged native app is unaffected.
const STILL_ON_WEB = new Set([
  "auth",
  "privacy",
  "terms",
  "cover",
  "safety",
  "helper-terms",
]);
export function isRetiredWebPath(path: string): boolean {
  const first = path.split("/").filter(Boolean)[0];
  return OPERATIONAL.has(first) && !STILL_ON_WEB.has(first);
}

export function isLegacyOperationalPath(path: string): boolean {
  return OPERATIONAL.has(path.split("/").filter(Boolean)[0]);
}

/** Auth links issued before the rebrand still return to the site root. */
export function isLegacyAuthReturn(
  path: string,
  search: string,
  hash: string,
): boolean {
  return (
    path === "/" &&
    (new URLSearchParams(search).has("code") ||
      /(?:^#|&)(?:access_token|refresh_token|error_description)=/.test(hash))
  );
}
