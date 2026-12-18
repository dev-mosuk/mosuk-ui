import PageQuickStartClient from '@/app/overview/quick-start/page.client';

export async function generateMetadata() {
  const title = `Быстрый старт`;
  const description = `Краткое руководство по началу работы с mosuk-ui включает несколько простых шагов для интеграции пакета в ваш проект.`;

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

export default function PageQuickStart() {
  return <PageQuickStartClient />;
}
