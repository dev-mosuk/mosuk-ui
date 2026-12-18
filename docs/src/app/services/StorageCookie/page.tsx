import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageStorageCookieClient from '@/app/services/StorageCookie/page.client';

export async function generateMetadata() {
  const title = `Cookie`;
  const description = ``;

  return {
    // SEO
    title: title,
    description: description,

    // OpenGraph
    openGraph: {
      siteName: `${process.env.NEXT_PUBLIC_SERVICE_NAME}`,
      type: `website`,
      locale: `ru_RU`,

      title: title,
      description: description,

      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SERVICE_URL}/static/logo/icon-512x512.png`,
          width: 512,
          height: 512,
        },
      ],
    },
  };
}

export default function PageStorageCookie() {
  const mainDemoCode = readKitDemoFence('services/StorageCookie/demo/main.md');

  return <PageStorageCookieClient mainDemoCode={mainDemoCode} />;
}
