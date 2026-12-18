'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChatArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Chat'>
      <Typography variant='tertiary' type='p3'>
        Chat собирает переписку: Viewport со сообщениями и Composer для ввода.
        Message поддерживает сторону, время, статус и медиа-слоты Avatar /
        Image / File.
      </Typography>
    </PageArticle>
  );
}
