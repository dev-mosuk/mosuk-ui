'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageBarChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='BarChart'>
      <Typography variant='tertiary' type='p3'>
        Столбчатый график на Recharts: группировка, стек, горизонтальный layout и KPI-варианты. Высоту задавайте className на корне.
      </Typography>
    </PageArticle>
  );
}
