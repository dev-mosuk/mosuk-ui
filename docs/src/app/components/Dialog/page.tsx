import PageDialogClient from '@/app/components/Dialog/page.client';
import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';

export async function generateMetadata() {
  const title = `Dialog`;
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

export default function PageDialog() {
  const mainDemoCode = readKitDemoFence('components/Dialog/demo/main.md');

  return <PageDialogClient mainDemoCode={mainDemoCode} />;
}
