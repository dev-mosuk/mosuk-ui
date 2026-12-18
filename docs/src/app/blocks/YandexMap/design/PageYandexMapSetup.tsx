import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export default function PageYandexMapSetup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='setup' className='scroll-mt-14'>Setup</Typography>

      <PageYandexMapSetupCode />
    </Section>
  );
}

function PageYandexMapSetupCode() {
  // 0. Данные
  const code = `
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      {children}
    </YandexMapProvider>
  );
}

export function MapPage() {
  return (
    <YandexMap location={{ center: [37.617644, 55.755819], zoom: 12 }}>
      <YandexMap.Default.Scheme.Layer />
      <YandexMap.Default.Features.Layer />
    </YandexMap>
  );
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
