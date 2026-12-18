import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageVirtualizerClient from '@/app/components/Virtualizer/page.client';

export async function generateMetadata() {
  const title = `Virtualizer`;
  const description = `Виртуализация коллекций: Virtualizer, ListLayout, GridLayout, TableLayout.`;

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

export default function PageVirtualizer() {
  const mainDemoCode = readKitDemoFence('components/Virtualizer/demo/main.md');

  return <PageVirtualizerClient mainDemoCode={mainDemoCode} />;
}
