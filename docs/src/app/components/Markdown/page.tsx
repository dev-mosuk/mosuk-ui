import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageMarkdownClient from '@/app/components/Markdown/page.client';

export async function generateMetadata() {
  const title = `Markdown`;
  const description = `Рендер markdown через Streamdown с поддержкой streaming и KaTeX.`;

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

export default function PageMarkdown() {
  const mainDemoCode = readKitDemoFence('components/Markdown/demo/main.md');

  return <PageMarkdownClient mainDemoCode={mainDemoCode} />;
}
