'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTypographyArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Typography'>
      <Typography variant='tertiary' type='p3'>
        {`Typography задаёт семантический и визуальный текст.
Типы: h1-h6 и p1-p6. По умолчанию type=p2 и variant=secondary.`}
      </Typography>
    </PageArticle>
  );
}
