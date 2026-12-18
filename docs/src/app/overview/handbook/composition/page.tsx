import PageHandbookCompositionClient from '@/app/overview/handbook/composition/page.client';

export async function generateMetadata() {
  const title = `Composition`;
  const description = `Children full-designed host: Button, Chip, Typography, tiers.`;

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

export default function PageHandbookComposition() {
  return <PageHandbookCompositionClient />;
}