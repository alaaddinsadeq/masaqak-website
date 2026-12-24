import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/site';

export const GET: APIRoute = () => {
  const lines = [
    'User-agent: *',
    'Allow: /',
  ];

  if (SITE_CONFIG.hasSiteUrl) {
    lines.push('', `Sitemap: ${SITE_CONFIG.siteUrl}/sitemap.xml`);
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
