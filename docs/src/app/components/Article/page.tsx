import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageArticleClient from '@/app/components/Article/page.client';

export async function generateMetadata() {
  const title = `Article`;
  const description = `Контейнер статьи: orientation horizontal или vertical, isDisabled.`;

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

export default function PageArticle() {
  const mainDemoCode = readKitDemoFence('components/Article/demo/main.md');

  return <PageArticleClient mainDemoCode={mainDemoCode} />;
}
