import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // The Pull Wall review page is left out on purpose: listing it here would tell
    // anyone reading robots.txt where the sign-in page is. It stays out of search
    // through its own noindex tag and the X-Robots-Tag header in next.config.ts.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
