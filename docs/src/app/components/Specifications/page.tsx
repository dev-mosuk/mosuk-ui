import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageSpecificationsClient from '@/app/components/Specifications/page.client';

export async function generateMetadata() {
  const title = `Specifications`;
  const description = ``;

  return {
    title: title,
    description: description,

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

export default function PageSpecifications() {
  const mainDemoCode = readKitDemoFence('components/Specifications/demo/main.md');

  return <PageSpecificationsClient mainDemoCode={mainDemoCode} />;
}
