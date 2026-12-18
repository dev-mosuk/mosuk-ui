import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageObserverClient from '@/app/components/Observer/page.client';

export async function generateMetadata() {
  const title = `Observer`;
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

export default function PageObserver() {
  const mainDemoCode = readKitDemoFence('components/Observer/demo/main.md');

  return <PageObserverClient mainDemoCode={mainDemoCode} />;
}
