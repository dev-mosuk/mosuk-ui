'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHeroSheetArticle() {
  // 0. Рендер
  return (
    <PageArticle title='HeroSheet'>
      <Typography variant='tertiary' type='p3'>
        Import: @mosuk/ui/blocks/HeroSheet. Связывает hero и панель Sheet, которая
        наезжает на него по скроллу или за ручку. Слоты: Hero, Backdrop, Sheet и
        Sheet.Handle.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        direction по умолчанию bottom, variant - primary, mode - default. default
        снапит по openThreshold (0.3) и closeThreshold (0.2). mode=free оставляет
        панель там, где ее отпустили. На корне есть CSS-переменная
        --hero-sheet-progress (0…1) для синка радиуса и хрома.
      </Typography>
    </PageArticle>
  );
}
