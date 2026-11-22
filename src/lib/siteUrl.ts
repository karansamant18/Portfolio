/**
 * Canonical site URL used for share previews, robots and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://karansamant.dev) once you have a custom domain; on Vercel it
 * falls back to the project's production URL, and locally to localhost.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/$/, '');
