'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageLineChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='LineChart'>
      <Typography variant='tertiary' type='p3'>
        Линейный график: несколько серий, штрих, sparkline, KPI и стат-карточки. Высоту задавайте className на корне.
      </Typography>
    </PageArticle>
  );
}
