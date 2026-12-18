import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageScreenSizeClient from '@/app/hooks/ScreenSize/page.client';

export async function generateMetadata() {
  const title = `useScreenSize`;
  const description = `Текущий брейкпоинт вьюпорта: size, isMobile, isTablet, isDesktop.`;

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

export default function PageScreenSize() {
  const mainDemoCode = readKitDemoFence('hooks/ScreenSize/demo/main.md');

  return <PageScreenSizeClient mainDemoCode={mainDemoCode} />;
}
