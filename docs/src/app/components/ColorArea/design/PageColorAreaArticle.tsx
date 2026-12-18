'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorAreaArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ColorArea'>
      <Typography variant='tertiary' type='p3'>
        {`ColorArea - двумерная плоскость для настройки двух каналов цвета (насыщенность и яркость, оттенок и альфа и т.д.).
Работает внутри ColorPicker или ColorField: значение цвета приходит из контекста, thumb перетаскивается по градиенту.
Ниже - типичная область с маркером и контролируемым значением через ColorPicker.`}
      </Typography>
    </PageArticle>
  );
}