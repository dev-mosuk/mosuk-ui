import PageHandbookClient from '@/app/overview/handbook/page.client';

export async function generateMetadata() {
  const title = `Handbook`;
  const description = `Подробный разбор конвенций @mosuk/ui и приложения: shared, components, pages, naming, styling.`;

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

export default function PageHandbook() {
  return <PageHandbookClient />;
}
