import PageInputClient from '@/app/components/Input/page.client';
import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';

export async function generateMetadata() {
  const title = `Input`;
  const description = `Однострочное текстовое поле: variant, size, press, animation, isDisabled, isReadOnly, isDanger. Label и ошибки - через Fieldset.`;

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

export default function PageInput() {
  const mainDemoCode = readKitDemoFence('components/Input/demo/main.md');

  return <PageInputClient mainDemoCode={mainDemoCode} />;
}
