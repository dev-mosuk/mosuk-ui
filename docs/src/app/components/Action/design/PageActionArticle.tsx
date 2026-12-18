'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageActionArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Action'>
      <Typography variant='tertiary' type='p3'>
        Action - кликабельная поверхность без семантики button. Подходит для карточки, строки списка или превью, которое должно отзываться на нажатие.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        По умолчанию рендерится как div. animation и press задают блик и отклик. isDisabled блокирует взаимодействие.
      </Typography>
    </PageArticle>
  );
}
