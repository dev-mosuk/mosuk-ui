'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageResizableArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Resizable'>
      <Typography variant='tertiary' type='p3'>
        Resizable - обёртка над react-resizable-panels. Group, Panel и Separator
        доступны как Resizable, Resizable.Panel и Resizable.Handle.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        isDisabled на корне, панели и ручке мапится на disabled. Импорт:
        @mosuk/ui/layout/resizable.
      </Typography>
    </PageArticle>
  );
}
