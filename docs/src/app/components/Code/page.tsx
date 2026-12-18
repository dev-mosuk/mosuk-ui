import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageCodeClient from '@/app/components/Code/page.client';

export async function generateMetadata() {
  const title = `Code`;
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

export default function PageCode() {
  const mainDemoCode = readKitDemoFence('components/Code/demo/main.md');

  return <PageCodeClient mainDemoCode={mainDemoCode} />;
}
