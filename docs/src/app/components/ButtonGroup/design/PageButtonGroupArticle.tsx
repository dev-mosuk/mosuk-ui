'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageButtonGroupArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ButtonGroup'>
      <Typography variant='tertiary' type='p3'>
        {`ButtonGroup объединяет несколько Button: общий variant, size и isDisabled, плюс скругление краёв группы.
Между кнопками можно поставить ButtonGroup.Separator - соседний элемент, не внутрь Button.
Ниже - типичная группа выравнивания с иконками.`}
      </Typography>
    </PageArticle>
  );
}
