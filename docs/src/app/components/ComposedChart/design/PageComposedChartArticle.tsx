'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageComposedChartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ComposedChart'>
      <Typography variant='tertiary' type='p3'>
        Комбинированный график: бар, линия и area в одном чарте. Высоту задавайте className на корне.
      </Typography>
    </PageArticle>
  );
}
