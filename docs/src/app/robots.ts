import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [],
    },
    host: process.env.NEXT_PUBLIC_SERVICE_URL,
    sitemap: process.env.NEXT_PUBLIC_SERVICE_URL + '/sitemap.xml',
  };
}
