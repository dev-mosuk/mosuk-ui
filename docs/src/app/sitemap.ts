import { MenuConstants } from '@/shared/app/constants/menu/constants';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  // 0. База URL
  const webURL = process.env.NEXT_PUBLIC_SERVICE_URL || '';

  // 1. Главная и пути из меню
  const hrefs = MenuConstants.flatMap((section) =>
    section.items.map((item) => item.href),
  );
  const paths = Array.from(new Set(['/', ...hrefs]));

  return paths.map((path) => ({
    url: path === '/' ? webURL : `${webURL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.8,
  }));
}
