'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageYandexMapAccessibility() {
  return (
    <Section>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Дублируйте адрес текстом вне canvas. Подписи в Marker — с достаточным контрастом.
Контролы зума kit — кнопки; не снимайте видимый focus без замены.`}
      </Typography>
    </Section>
  );
}