'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageProgressBarArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ProgressBar'>
      <Typography variant='tertiary' type='p3'>
        {`ProgressBar показывает прогресс операции по горизонтали.
Слои: ProgressBar и ProgressBar.Indicator. Без видимой подписи задайте aria-label.`}
      </Typography>
    </PageArticle>
  );
}
