'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorFieldArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ColorField'>
      <Typography variant='tertiary' type='p3'>
        {`ColorField - поле ввода цвета в hex или другом формате, с клавиатурой и валидацией react-aria.
Группа ColorField.Group оборачивает input, Prefix и Suffix задают слоты слева и справа.
Ниже - контролируемое значение с outline-группой на всю ширину.`}
      </Typography>
    </PageArticle>
  );
}