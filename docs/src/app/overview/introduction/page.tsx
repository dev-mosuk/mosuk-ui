import PageIntroductionClient from '@/app/overview/introduction/page.client';

export async function generateMetadata() {
  const title = `Введение`;
  const description = `Философия mosuk-ui: styled kit между Base UI и HeroUI, subpath imports и модель стилей.`;

  return {
    title,
    description,
    openGraph: {
      siteName: `${process.env.NEXT_PUBLIC_SERVICE_NAME}`,
      type: `website`,
      locale: `ru_RU`,
      title,
      description,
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

export default function PageIntroduction() {
  return <PageIntroductionClient />;
}
