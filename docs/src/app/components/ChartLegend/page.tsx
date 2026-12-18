import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageChartLegendClient from '@/app/components/ChartLegend/page.client';

export async function generateMetadata() {
  const title = `ChartLegend`;
  const description = ``;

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

export default function PageChartLegend() {
  const mainDemoCode = readKitDemoFence('components/ChartLegend/demo/main.md');

  return <PageChartLegendClient mainDemoCode={mainDemoCode} />;
}
