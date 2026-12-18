import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export default function PageYandexMapFeature() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='feature' className='scroll-mt-14'>Feature</Typography>

      <PageYandexMapFeatureCode />
    </Section>
  );
}

function PageYandexMapFeatureCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      <YandexMap location={{ center: [37.617644, 55.755819], zoom: 12 }}>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        <YandexMap.Feature
          geometry={{
            type: 'Point',
            coordinates: [37.617644, 55.755819],
          }}
        />
      </YandexMap>
    </YandexMapProvider>
  );
}`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
