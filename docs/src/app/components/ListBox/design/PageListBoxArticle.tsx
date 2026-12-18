'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageListBoxArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ListBox'>
      <Typography variant='tertiary' type='p3'>
        {`ListBox показывает список опций и позволяет выбрать одну или несколько.
Слои: ListBox, Item и Item.Indicator. По умолчанию mode single, variant primary.`}
      </Typography>
    </PageArticle>
  );
}
