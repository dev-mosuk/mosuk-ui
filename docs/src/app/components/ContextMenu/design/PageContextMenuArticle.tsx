'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageContextMenuArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ContextMenu'>
      <Typography variant='tertiary' type='p3'>
        Контекстное меню по ПКМ. На touch открывается long-press через Base UI.
        Open - зона триггера, Overview позиционирует панель у курсора,
        Overview.Popup - содержимое. Пункты кладите как обычные узлы внутри Popup.
      </Typography>
    </PageArticle>
  );
}
