'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartLegendArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ChartLegend'>
      <Typography variant='tertiary' type='p3'>
        Легенда для графиков: маркер Indicator с tone и подпись Label.
      </Typography>
    </PageArticle>
  );
}
