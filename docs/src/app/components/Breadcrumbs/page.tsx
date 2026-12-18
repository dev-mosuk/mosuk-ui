import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageBreadcrumbsClient from '@/app/components/Breadcrumbs/page.client';

export async function generateMetadata() {
  const title = `Breadcrumbs`;
  const description = `Навигационный путь: Breadcrumbs.Button и Breadcrumbs.Icon, size, variant, isDisabled. Последний шаг - текущая страница.`;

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

export default function PageBreadcrumbs() {
  const mainDemoCode = readKitDemoFence('components/Breadcrumbs/demo/main.md');

  return <PageBreadcrumbsClient mainDemoCode={mainDemoCode} />;
}
