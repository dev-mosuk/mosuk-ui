import PageMainClient from '@/app/main/page.client';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const title = `${process.env.NEXT_PUBLIC_SERVICE_NAME}`;
  const description = ``;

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

export default async function PageMain() {
  return <PageMainClient />;
}
