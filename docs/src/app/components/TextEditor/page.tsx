import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageTextEditorClient from '@/app/components/TextEditor/page.client';

export async function generateMetadata() {
  const title = `TextEditor`;
  const description = `Rich text на TipTap: тулбар, команды и controlled JSONContent.`;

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

export default function PageTextEditor() {
  const mainDemoCode = readKitDemoFence('components/TextEditor/demo/main.md');

  return <PageTextEditorClient mainDemoCode={mainDemoCode} />;
}
