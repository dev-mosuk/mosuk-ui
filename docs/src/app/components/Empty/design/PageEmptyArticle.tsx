'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageEmptyArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Empty'>
      <Typography variant='tertiary' type='p3'>
        {`Empty - заглушка пустого списка на базе Card: Icon (svg), Subject, Comment и Button.
Variant, press, animation и disabled - из Card. Несколько CTA = несколько Empty.Button.`}
      </Typography>
    </PageArticle>
  );
}
