'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTimePickerArticle() {
  // 0. Рендер
  return (
    <PageArticle title='TimePicker'>
      <Typography variant='tertiary' type='p3'>
        {`TimePicker выбирает время суток (часы и минуты) через поповер со списками.
Значение - объект Time из @internationalized/date. Поддерживаются контролируемый value и onChange, состояния isDisabled и isInvalid.`}
      </Typography>
    </PageArticle>
  );
}