'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageProgressCircleArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ProgressCircle'>
      <Typography variant='tertiary' type='p3'>
        {`ProgressCircle показывает прогресс по кругу.
Слои: ProgressCircle и ProgressCircle.Indicator. Без видимой подписи задайте aria-label.`}
      </Typography>
    </PageArticle>
  );
}
