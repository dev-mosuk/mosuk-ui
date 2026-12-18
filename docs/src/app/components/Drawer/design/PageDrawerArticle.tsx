'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageDrawerArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Drawer'>
      <Typography variant='tertiary' type='p3'>
        {`Drawer - панель с края экрана: фильтры, детали, меню.
Слои: Open открывает, Viewport держит Backdrop и Popup, внутри - Handle, Header, Body, Footer и Close.`}
      </Typography>
    </PageArticle>
  );
}
