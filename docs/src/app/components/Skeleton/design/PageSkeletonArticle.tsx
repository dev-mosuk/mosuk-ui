'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSkeletonArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Skeleton'>
      <Typography variant='tertiary' type='p3'>
        {`Skeleton показывает форму контента на время загрузки.
Форма задаётся className. По умолчанию animation=shimmer и variant=primary.`}
      </Typography>
    </PageArticle>
  );
}
