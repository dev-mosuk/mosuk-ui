import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageActionClient from '@/app/components/Action/page.client';

export async function generateMetadata() {
  const title = `Action`;
  const description = `Интерактивная поверхность без семантики кнопки: animation, press, isDisabled.`;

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

export default function PageAction() {
  const mainDemoCode = readKitDemoFence('components/Action/demo/main.md');

  return <PageActionClient mainDemoCode={mainDemoCode} />;
}
