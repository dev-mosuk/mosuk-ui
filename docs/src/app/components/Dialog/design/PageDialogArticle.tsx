'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageDialogArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Dialog'>
      <Typography variant='tertiary' type='p3'>
        {`Dialog - модальное окно по центру: подтверждение, форма, крупный контент.
Слои: Open открывает, Viewport держит Backdrop и Popup, внутри - Header, Body, Footer и Close.`}
      </Typography>
    </PageArticle>
  );
}
