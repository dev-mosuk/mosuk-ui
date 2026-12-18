'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageObserverArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Observer'>
      <Typography variant='tertiary' type='p3'>
        {`Observer - невидимый якорь 1x1 для IntersectionObserver: absolute bottom по центру relative-родителя, без кликов и без своей логики.
Пакет только рисует маркер; подписку на IntersectionObserver пишете сами. Ниже - скролл списка: счётчик растёт, когда якорь входит в зону видимости.`}
      </Typography>
    </PageArticle>
  );
}
