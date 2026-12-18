'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageLinkArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Link'>
      <Typography variant='tertiary' type='p3'>
        Link оформляет переход: цвет через variant, подчеркивание через underline. Иконку внешнего перехода кладут в Link.Icon.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        По умолчанию это тег a, variant=primary и underline=hover. isDisabled снимает переход с клавиатуры.
      </Typography>
    </PageArticle>
  );
}
