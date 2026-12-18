import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageTextareaClient from '@/app/components/Textarea/page.client';

export async function generateMetadata() {
  const title = `Textarea`;
  const description = `Многострочное поле: variant, size, rows, isAutoSize, press, animation, isDisabled, isReadOnly, isDanger. Label и ошибки - через Fieldset.`;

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

export default function PageTextarea() {
  const mainDemoCode = readKitDemoFence('components/Textarea/demo/main.md');

  return <PageTextareaClient mainDemoCode={mainDemoCode} />;
}
