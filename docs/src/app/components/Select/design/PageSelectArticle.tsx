'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSelectArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Select'>
      <Typography variant='tertiary' type='p3'>
        Select - выбор через Open (InputGroup), Input и Overview с ListBox.
        mode=search даёт editable query и фильтр списка. isMultiple - несколько
        значений. Для выбора с chips используйте MultiSelect.
      </Typography>
    </PageArticle>
  );
}
