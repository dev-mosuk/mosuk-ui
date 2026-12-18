'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHintArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Hint'>
      <Typography variant='tertiary' type='p3'>
        {`Hint - подсказка рядом с полем: SVG и/или текст на одном хосте.
Цвет, animation и press как у Typography. Статусы info/success/warning/error - в Fieldset.Hint.`}
      </Typography>
    </PageArticle>
  );
}
