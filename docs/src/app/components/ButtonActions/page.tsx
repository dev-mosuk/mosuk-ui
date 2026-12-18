import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageButtonActionsClient from '@/app/components/ButtonActions/page.client';

export async function generateMetadata() {
  const title = `ButtonActions`;
  const description = `Панель действий: orientation, align и isDisabled для группы кнопок.`;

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

export default function PageButtonActions() {
  const mainDemoCode = readKitDemoFence('components/ButtonActions/demo/main.md');

  return <PageButtonActionsClient mainDemoCode={mainDemoCode} />;
}
