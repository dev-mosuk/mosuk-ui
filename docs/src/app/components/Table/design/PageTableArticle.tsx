'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTableArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Table'>
      <Typography variant='tertiary' type='p3'>
        Table - таблица строк и колонок на React Aria Components. Поддерживает
        сортировку, выбор, ресайз колонок, липкие ячейки и подгрузку.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Shell: Table variant и Table.Scroll (scroll и isResizable). RAC props -
        на Table.Content. Header isSticky и sticky на Column/Cell задают липкие
        края.
      </Typography>
    </PageArticle>
  );
}
