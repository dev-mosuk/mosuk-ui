'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCardArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Card'>
      <Typography variant='tertiary' type='p3'>
        {`Card - оболочка для группировки контента: панель, блок настроек, карточка товара.
По умолчанию это div с фоном, скруглением и тенью. Внутрь кладите свой JSX - Typography, кнопки, формы.
Ниже - типичный случай с заголовком, текстом и действием.`}
      </Typography>
    </PageArticle>
  );
}
