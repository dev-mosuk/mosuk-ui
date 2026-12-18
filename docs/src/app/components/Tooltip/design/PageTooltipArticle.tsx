'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTooltipArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Tooltip'>
      <Typography variant='tertiary' type='p3'>
        {`Tooltip показывает короткую подсказку при наведении или фокусе.
Слои: Open - триггер, Content - панель. По умолчанию variant=primary.`}
      </Typography>
    </PageArticle>
  );
}
