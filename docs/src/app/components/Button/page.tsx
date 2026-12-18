import PageButtonClient from '@/app/components/Button/page.client';
import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';

export async function generateMetadata() {
  const title = `Button`;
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

export default function PageButton() {
  const mainDemoCode = readKitDemoFence('components/Button/demo/main.md');

  return <PageButtonClient mainDemoCode={mainDemoCode} />;
}
