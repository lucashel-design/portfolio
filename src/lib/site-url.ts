// The public address of the site, used for canonical URLs, hreflang links,
// the sitemap and robots.txt. Set NEXT_PUBLIC_SITE_URL in Vercel
// (e.g. https://lucas-helfensteller.vercel.app); locally it falls back to localhost.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
