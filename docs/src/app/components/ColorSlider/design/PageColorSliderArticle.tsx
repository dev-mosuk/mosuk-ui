'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSliderArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ColorSlider'>
      <Typography variant='tertiary' type='p3'>
        {`ColorSlider - одноканальный слайдер внутри цветового контекста: оттенок, насыщенность, альфа и др.
Обязательный prop channel согласуется с colorSpace (hsl, hsb, rgb). Track рисует градиент канала.
Используйте внутри ColorPicker вместе с ColorArea.`}
      </Typography>
    </PageArticle>
  );
}