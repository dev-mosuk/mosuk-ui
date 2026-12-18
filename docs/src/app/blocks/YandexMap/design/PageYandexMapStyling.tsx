'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageYandexMapStyling() {
  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Размер карты задавайте className на YandexMap (h-*, w-full, rounded-*).
У block нет публичных CSS-переменных kit — оформление тайлов и маркеров через children Marker и API ymaps3.`}
      </Typography>
    </Section>
  );
}