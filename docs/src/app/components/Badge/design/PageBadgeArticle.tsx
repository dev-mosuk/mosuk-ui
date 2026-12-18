'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBadgeArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Badge'>
      <Typography variant='tertiary' type='p3'>
        Badge - относительный контейнер для метки. Точка живет в Badge.Dot и цепляется к углу родителя.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        У корня нет variant. Стиль точки задают variant, press, placement и size.
      </Typography>
    </PageArticle>
  );
}
