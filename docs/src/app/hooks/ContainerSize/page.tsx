import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageContainerSizeClient from '@/app/hooks/ContainerSize/page.client';

export async function generateMetadata() {
  const title = `useContainerSize`;
  const description = `Брейкпоинт ширины элемента: size и флаги is13xs-is7xl.`;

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

export default function PageContainerSize() {
  const mainDemoCode = readKitDemoFence('hooks/ContainerSize/demo/main.md');

  return <PageContainerSizeClient mainDemoCode={mainDemoCode} />;
}
