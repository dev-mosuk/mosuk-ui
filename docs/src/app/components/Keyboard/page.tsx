import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageKeyboardClient from '@/app/components/Keyboard/page.client';

export async function generateMetadata() {
  const title = `Keyboard`;
  const description = `Клавиатурные сочетания: Keyboard, Symbol и Key.`;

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

export default function PageKeyboard() {
  const mainDemoCode = readKitDemoFence('components/Keyboard/demo/main.md');

  return <PageKeyboardClient mainDemoCode={mainDemoCode} />;
}
