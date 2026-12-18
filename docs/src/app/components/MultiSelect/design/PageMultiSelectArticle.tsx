'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageMultiSelectArticle() {
  // 0. Рендер
  return (
    <PageArticle title='MultiSelect'>
      <Typography variant='tertiary' type='p3'>
        MultiSelect - мультивыбор с полем поиска и chips. Open держит Input,
        Chips показывают выбранное, Overview связывает ListBox (multiple +
        filter) с корнем.
      </Typography>
    </PageArticle>
  );
}
