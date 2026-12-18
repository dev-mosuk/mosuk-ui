'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageRadialChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='RadialChart'>
      <Typography variant='tertiary' type='p3'>
        Радиальные бары: gauge, progress ring и сетка с подписями.
      </Typography>
    </PageArticle>
  );
}
