'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAvatarArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Avatar'>
      <Typography variant='tertiary' type='p3'>
        {`Avatar показывает фото профиля или запасной контент, пока картинки нет.
Состав: Avatar.View и Avatar.Fallback внутри корня. Если View не загрузился - виден Fallback (инициалы, иконка).
Ниже - типичный случай с фото и запасными инициалами.`}
      </Typography>
    </PageArticle>
  );
}
