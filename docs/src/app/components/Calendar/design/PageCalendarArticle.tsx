'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCalendarArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Calendar'>
      <Typography variant='tertiary' type='p3'>
        Calendar - выбор даты в сетке месяца на React Aria. Ниже - базовая
        сборка с variant=outline.
      </Typography>
    </PageArticle>
  );
}
