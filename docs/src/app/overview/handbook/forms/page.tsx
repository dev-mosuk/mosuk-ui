import PageHandbookFormsClient from '@/app/overview/handbook/forms/page.client';

export async function generateMetadata() {
  const title = `Forms`;
  const description = `Fieldset, Input, InputGroup, Hint - compound без Typography внутри поля.`;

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

export default function PageHandbookForms() {
  return <PageHandbookFormsClient />;
}