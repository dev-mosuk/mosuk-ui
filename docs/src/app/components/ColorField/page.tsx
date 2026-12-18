import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageColorFieldClient from '@/app/components/ColorField/page.client';

export async function generateMetadata() {
  const title = `ColorField`;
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

export default function PageColorField() {
  const mainDemoCode = readKitDemoFence('components/ColorField/demo/main.md');

  return <PageColorFieldClient mainDemoCode={mainDemoCode} />;
}