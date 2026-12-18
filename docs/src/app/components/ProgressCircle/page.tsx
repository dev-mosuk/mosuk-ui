import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageProgressCircleClient from '@/app/components/ProgressCircle/page.client';

export async function generateMetadata() {
  const title = `ProgressCircle`;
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

export default function PageProgressCircle() {
  const mainDemoCode = readKitDemoFence('components/ProgressCircle/demo/main.md');

  return <PageProgressCircleClient mainDemoCode={mainDemoCode} />;
}
