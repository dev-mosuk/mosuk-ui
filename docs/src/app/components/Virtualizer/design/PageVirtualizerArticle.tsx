'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageVirtualizerArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Virtualizer'>
      <Typography variant='tertiary' type='p3'>
        Virtualizer - реэкспорт React Aria Virtualizer. Рядом экспортируются
        ListLayout, GridLayout, TableLayout и стартовые опции для Table.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Оборачивайте коллекцию с большим числом строк. Для Table добавьте
        data-virtualized и смотрите секцию Virtualization на странице Table.
      </Typography>
    </PageArticle>
  );
}
