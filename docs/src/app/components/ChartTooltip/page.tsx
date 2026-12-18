import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageChartTooltipClient from '@/app/components/ChartTooltip/page.client';

export async function generateMetadata() {
  const title = `ChartTooltip`;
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

export default function PageChartTooltip() {
  const mainDemoCode = readKitDemoFence('components/ChartTooltip/demo/main.md');

  return <PageChartTooltipClient mainDemoCode={mainDemoCode} />;
}
