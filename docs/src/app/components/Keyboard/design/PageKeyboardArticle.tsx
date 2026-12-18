'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageKeyboardArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Keyboard'>
      <Typography variant='tertiary' type='p3'>
        Keyboard показывает сочетания клавиш. Symbol рисует системный глиф по
        keyValue, Key - произвольный символ вроде буквы.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        По умолчанию корень - kbd, Symbol - abbr, Key - span. Для другого тега
        задайте as.
      </Typography>
    </PageArticle>
  );
}
