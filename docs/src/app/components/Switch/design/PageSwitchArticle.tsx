'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSwitchArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Switch'>
      <Typography variant='tertiary' type='p3'>
        {`Switch переключает boolean-состояние. Слои: Switch и Switch.Thumb.
Подпись снаружи через label + htmlFor/id. По умолчанию size=5 и variant=primary.`}
      </Typography>
    </PageArticle>
  );
}
