'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PagePopoverArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Popover'>
      <Typography variant='tertiary' type='p3'>
        {`Popover показывает богатый контент у триггера: меню, профиль, короткая форма.
Слои: Open открывает, Overview позиционирует, Overview.Popup - панель. По умолчанию variant=primary.`}
      </Typography>
    </PageArticle>
  );
}
