import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageBadgeClient from '@/app/components/Badge/page.client';

export async function generateMetadata() {
  const title = `Badge`;
  const description = `Якорь для Badge.Dot: variant, press, placement и size точки.`;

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

export default function PageBadge() {
  const mainDemoCode = readKitDemoFence('components/Badge/demo/main.md');

  return <PageBadgeClient mainDemoCode={mainDemoCode} />;
}
