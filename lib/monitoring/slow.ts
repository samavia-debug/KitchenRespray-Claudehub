/**
 * Error message prefix for a site that answered only on a second try (see checkWebsiteHealth).
 * Its own module so status.ts, which client components import, doesn't pull in node:tls.
 */
export const SLOW_PREFIX = "Slow:";
