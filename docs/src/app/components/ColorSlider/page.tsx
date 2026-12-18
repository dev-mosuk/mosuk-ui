import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageColorSliderClient from '@/app/components/ColorSlider/page.client';

export async function generateMetadata() {
  const title = `ColorSlider`;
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

export default function PageColorSlider() {
  const mainDemoCode = readKitDemoFence('components/ColorSlider/demo/main.md');

  return <PageColorSliderClient mainDemoCode={mainDemoCode} />;
}