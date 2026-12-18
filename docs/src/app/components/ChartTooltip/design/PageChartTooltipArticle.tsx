'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChartTooltipArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ChartTooltip'>
      <Typography variant='tertiary' type='p3'>
        Композиция tooltip для графиков: слоты Header, Item, Indicator. Пропы isActive и isHeaderHidden управляют видимостью.
      </Typography>
    </PageArticle>
  );
}
