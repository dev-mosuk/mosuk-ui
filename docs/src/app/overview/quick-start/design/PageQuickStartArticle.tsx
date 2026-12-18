'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from 'mosuk-ui/components/Typography';

export default function PageQuickStartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Быстрый старт'>
      <Typography variant='tertiary' type='p3'>
        Краткое руководство по началу работы с mosuk-ui включает несколько
        простых шагов для интеграции пакета в ваш проект.
      </Typography>
    </PageArticle>
  );
}
