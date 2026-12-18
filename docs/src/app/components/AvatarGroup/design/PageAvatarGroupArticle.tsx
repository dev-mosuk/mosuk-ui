'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAvatarGroupArticle() {
  // 0. Рендер
  return (
    <PageArticle title='AvatarGroup'>
      <Typography variant='tertiary' type='p3'>
        {`AvatarGroup собирает несколько Avatar в стек или сетку, с общим size и variant.
Опционально AvatarGroup.Count показывает остаток (+N). Ниже - типичный стек с фото, инициалами и счётчиком.`}
      </Typography>
    </PageArticle>
  );
}
