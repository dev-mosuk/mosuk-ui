'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSwiperArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Swiper'>
      <Typography variant='tertiary' type='p3'>
        {`Swiper в @mosuk/ui - надстройка над swiper/react для удобной сборки.
Корень пробрасывает props Swiper; сверху - Slide, Hover, Navigation, Prev, Next.
Модули (Mousewheel, Keyboard и др.) импортируйте из swiper/modules.
Тема CSS подключается вместе с бандлом @mosuk/ui.`}
      </Typography>
    </PageArticle>
  );
}
