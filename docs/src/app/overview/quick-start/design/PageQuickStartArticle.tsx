'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageQuickStartArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Быстрый старт'>
      <Typography variant='tertiary' type='p3'>
        Install, один CSS-импорт, ThemeProvider и первый Button. Peers: React
        19 и Tailwind CSS 4; Tiptap и Recharts - только если нужны TextEditor /
        charts.
      </Typography>
    </PageArticle>
  );
}
