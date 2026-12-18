'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageVideoArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Video'>
      <Typography variant='tertiary' type='p3'>
        {`Video - стилизованный нативный video: src, poster, controls и остальные атрибуты. src в демо нет - подставьте ролик проекта.`}
      </Typography>
    </PageArticle>
  );
}
