'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCounterArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Counter'>
      <Typography variant='tertiary' type='p3'>
        {`Counter анимированно показывает число - корзина, итоги, метрики.
Это display, не инпут. Передайте value; children не поддерживаются.`}
      </Typography>
    </PageArticle>
  );
}
