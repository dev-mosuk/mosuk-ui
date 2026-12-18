import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export default function PageYandexMapMarker() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='marker' className='scroll-mt-14'>Marker</Typography>

      <PageYandexMapMarkerCode />
    </Section>
  );
}

function PageYandexMapMarkerCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      <YandexMap location={{ center: [37.617644, 55.755819], zoom: 12 }}>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        <YandexMap.Marker coordinates={[37.617644, 55.755819]}>
          <span>Москва</span>
        </YandexMap.Marker>
      </YandexMap>
    </YandexMapProvider>
  );
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
