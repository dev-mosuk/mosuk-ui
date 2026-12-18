'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageButtonArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Button'>
      <Typography variant='tertiary' type='p3'>
        {`Button запускает действие по клику: отправка формы, подтверждение шага, сценарий вроде «В корзину».
По умолчанию это нативный button с variant=primary. Оформление задаёт variant, внутрь кладут текст, иконку или оба.
Ниже - типичный случай с иконкой, подписью и реакцией на клик.`}
      </Typography>
    </PageArticle>
  );
}
