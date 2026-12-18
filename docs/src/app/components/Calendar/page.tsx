import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import PageCalendarClient from '@/app/components/Calendar/page.client';

export async function generateMetadata() {
  const title = `Calendar`;
  const description = `Выбор даты: Calendar compound (Header, Grid, Cell), variant, YearPicker, value/onChange, bounds, unavailable, isDisabled, selectionMode, CellIndicator.`;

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

export default function PageCalendar() {
  const mainDemoCode = readKitDemoFence('components/Calendar/demo/main.md');

  return <PageCalendarClient mainDemoCode={mainDemoCode} />;
}
