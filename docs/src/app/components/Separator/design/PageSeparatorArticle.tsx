'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSeparatorArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Separator'>
      <Typography variant='tertiary' type='p3'>
        {`Separator визуально разделяет блоки контента.
По умолчанию это hr с orientation=horizontal и variant=primary.`}
      </Typography>
    </PageArticle>
  );
}
