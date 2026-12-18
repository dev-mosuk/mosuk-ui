'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSliderCellArticle() {
  // 0. Рендер
  return (
    <PageArticle title='CellSlider'>
      <Typography variant='tertiary' type='p3'>
        {`CellSlider - слайдер в виде ячейки настроек: label слева, value справа.
Слои: CellSlider, Label, Value, Track, Indicator и Thumb. Orientation всегда horizontal.`}
      </Typography>
    </PageArticle>
  );
}
