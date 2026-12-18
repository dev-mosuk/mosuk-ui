import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageLinkClient from '@/app/components/Link/page.client';

export async function generateMetadata() {
  const title = `Link`;
  const description = `Текстовая ссылка: variant, underline и слот Link.Icon.`;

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

export default function PageLink() {
  const mainDemoCode = readKitDemoFence('components/Link/demo/main.md');

  return <PageLinkClient mainDemoCode={mainDemoCode} />;
}
