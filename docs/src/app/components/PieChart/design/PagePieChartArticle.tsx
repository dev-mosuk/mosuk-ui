'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PagePieChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='PieChart'>
      <Typography variant='tertiary' type='p3'>
        Круговая и кольцевая диаграмма, вложенные кольца и breakdown с легендой.
      </Typography>
    </PageArticle>
  );
}
