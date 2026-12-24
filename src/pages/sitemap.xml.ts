import type { APIRoute } from 'astro';
import { ROUTES, SITE_CONFIG, localizePath } from '../data/site';

export const GET: APIRoute = () => {
  const origin = SITE_CONFIG.hasSiteUrl ? SITE_CONFIG.siteUrl : '';
  const urls: string[] = [];

  for (const route of ROUTES) {
    const arLoc = `${origin}${localizePath('ar', route)}`;
    const enLoc = `${origin}${localizePath('en', route)}`;

    urls.push(`  <url>
    <loc>${arLoc}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${arLoc}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${arLoc}" />
  </url>`);

    urls.push(`  <url>
    <loc>${enLoc}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${arLoc}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${arLoc}" />
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
