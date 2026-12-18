'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSectionArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Section'>
      <Typography variant='tertiary' type='p3'>
        {`Section из @mosuk/ui - семантический контейнер: flex-колонка с gap.
По умолчанию тег section. Не путать с Section оболочки страницы docs.`}
      </Typography>
    </PageArticle>
  );
}
