import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: process.env.NEXT_PUBLIC_SERVICE_NAME,
    short_name: process.env.NEXT_PUBLIC_SERVICE_NAME,
    description: `Создаём цифровые продукты под задачи бизнеса - от корпоративных сайтов и интернет-магазинов до сложных web-приложений и онлайн-сервисов`,

    scope: '/',
    start_url: '/',

    display: 'standalone',
    theme_color: '#fff',
    background_color: '#fff',

    icons: [
      {
        src:
          process.env.NEXT_PUBLIC_SERVICE_URL + '/static/logo/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src:
          process.env.NEXT_PUBLIC_SERVICE_URL + '/static/logo/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
