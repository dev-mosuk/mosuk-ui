'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageFieldsetArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Fieldset'>
      <Typography variant='tertiary' type='p3'>
        {`Fieldset связывает подпись, поле и подсказку. Field.Input пишет id и name в контекст, Label на него опирается. Hint.type (info/success/warning/error) мапится на цвет Hint и красит рамку Field.`}
      </Typography>
    </PageArticle>
  );
}
