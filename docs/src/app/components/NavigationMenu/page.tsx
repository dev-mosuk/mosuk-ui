import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageNavigationMenuClient from '@/app/components/NavigationMenu/page.client';

export async function generateMetadata() {
  const title = `NavigationMenu`;
  const description = `Меню с выпадающим обзором: List, Item, Open, Content, Overview и Backdrop.`;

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

export default function PageNavigationMenu() {
  const mainDemoCode = readKitDemoFence('components/NavigationMenu/demo/main.md');

  return <PageNavigationMenuClient mainDemoCode={mainDemoCode} />;
}
