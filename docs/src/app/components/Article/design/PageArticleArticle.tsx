'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageArticleArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Article'>
      <Typography variant='tertiary' type='p3'>
        Article собирает заголовок и текст в одну поверхность. orientation раскладывает детей в ряд или в колонку.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        По умолчанию это тег article и orientation=horizontal. isDisabled помечает блок как недоступный.
      </Typography>
    </PageArticle>
  );
}
