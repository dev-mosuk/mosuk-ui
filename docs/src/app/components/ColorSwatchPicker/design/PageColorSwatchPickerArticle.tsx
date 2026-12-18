'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSwatchPickerArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ColorSwatchPicker'>
      <Typography variant='tertiary' type='p3'>
        {`ColorSwatchPicker - сетка или стек готовых цветов с выбором одного значения.
Каждый цвет - ColorSwatchPicker.Item со Swatch и Indicator. layout, size и variant управляют раскладкой и формой.`}
      </Typography>
    </PageArticle>
  );
}