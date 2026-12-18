'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadarChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='RadarChart'>
      <Typography variant='tertiary' type='p3'>
        Радарный график для сравнения метрик по категориям. По умолчанию высота h-72.
      </Typography>
    </PageArticle>
  );
}
