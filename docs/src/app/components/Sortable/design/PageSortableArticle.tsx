'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSortableArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Sortable'>
      <Typography variant='tertiary' type='p3'>
        {`Sortable - контролируемый список с drag-and-drop на dnd-kit: порядок задаётся через value и onValueChange.
Каждый элемент - Sortable.Item с уникальным value; перетаскивание можно ограничить Sortable.Item.Handle.
Sortable.Overlay рисует превью активного элемента; strategy выбирает вертикальный, горизонтальный или grid режим сортировки.`}
      </Typography>
    </PageArticle>
  );
}
