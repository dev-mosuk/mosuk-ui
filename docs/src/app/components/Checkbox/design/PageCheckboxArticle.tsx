'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCheckboxArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Checkbox'>
      <Typography variant='tertiary' type='p3'>
        {`Checkbox отмечает один пункт. Слои: Checkbox и Checkbox.Indicator.
Подпись снаружи через label + htmlFor/id. Иконка - children Indicator.`}
      </Typography>
    </PageArticle>
  );
}
