'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSpecificationsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Specifications'>
      <Typography variant='tertiary' type='p3'>
        {`Specifications собирает пары термин-значение: артикул, материал, гарантия.
Item - нативный dl, Term и Value - dt/dd, Separator - лидер из точек между ними.`}
      </Typography>
    </PageArticle>
  );
}
