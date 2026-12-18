'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageToggleArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Toggle'>
      <Typography variant='tertiary' type='p3'>
        {`Toggle - лёгкий переключатель одного значения из небольшого набора без трека вокруг.
Импортируйте Toggle и собирайте части через точечную нотацию: Toggle.Button с value и Toggle.Indicator под активной кнопкой.
Ниже - вид списка: сетка, список и таблица.`}
      </Typography>
    </PageArticle>
  );
}
