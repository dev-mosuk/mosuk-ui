'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSliderArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Slider'>
      <Typography variant='tertiary' type='p3'>
        {`Slider выбирает значение в диапазоне.
Слои: Slider, Value, Track, Indicator, Steps и Thumb. На Base UI Slider.`}
      </Typography>
    </PageArticle>
  );
}
