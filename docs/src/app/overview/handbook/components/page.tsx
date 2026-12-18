import PageHandbookComponentsClient from '@/app/overview/handbook/components/page.client';

export async function generateMetadata() {
  const title = `Components`;
  const description = `Где лежит UI, Tailwind, CSS modules, props is*, triad provider-hook-service.`;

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

export default function PageHandbookComponents() {
  return <PageHandbookComponentsClient />;
}
