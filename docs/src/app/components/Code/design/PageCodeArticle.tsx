'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageCodeArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Code'>
      <Typography variant='tertiary' type='p3'>
        {`Code показывает исходник с подсветкой синтаксиса.
Тема Prism (oneLight / oneDark) берётся из ThemeProvider через useTheme, либо задаётся prop syntax.
По умолчанию видны номера строк. Ниже - типичный блок с language=tsx.`}
      </Typography>
    </PageArticle>
  );
}
