'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAreaChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='AreaChart'>
      <Typography variant='tertiary' type='p3'>
        Area-график на Recharts: несколько серий, стек, sparkline и KPI. Высоту задавайте className на корне.
      </Typography>
    </PageArticle>
  );
}
