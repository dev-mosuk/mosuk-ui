import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageInputGroupClient from '@/app/components/InputGroup/page.client';

export async function generateMetadata() {
  const title = `InputGroup`;
  const description = `Группа вокруг Input: Prefix и Postfix, variant, size, isDisabled. Label и ошибки - через Fieldset.`;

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

export default function PageInputGroup() {
  const mainDemoCode = readKitDemoFence('components/InputGroup/demo/main.md');

  return <PageInputGroupClient mainDemoCode={mainDemoCode} />;
}
