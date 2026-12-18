import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageResizableClient from '@/app/layout/Resizable/page.client';

export async function generateMetadata() {
  const title = `Resizable`;
  const description = `Изменяемые панели: Resizable, Panel и Handle.`;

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

export default function PageResizable() {
  const mainDemoCode = readKitDemoFence('layout/Resizable/demo/main.md');

  return <PageResizableClient mainDemoCode={mainDemoCode} />;
}
