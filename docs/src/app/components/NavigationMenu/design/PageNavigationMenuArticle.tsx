'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageNavigationMenuArticle() {
  // 0. Рендер
  return (
    <PageArticle title='NavigationMenu'>
      <Typography variant='tertiary' type='p3'>
        NavigationMenu - горизонтальное меню с панелью обзора. Пункты живут в List и Item, триггер - Open, содержимое панели - Content.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Overview с Popup держит Viewport и Arrow. Backdrop закрывает фон. variant панели задается на Overview.Popup.
      </Typography>
    </PageArticle>
  );
}
