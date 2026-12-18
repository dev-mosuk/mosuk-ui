'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageMarkdownArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Markdown'>
      <Typography variant='tertiary' type='p3'>
        Markdown рендерит строку через Streamdown. Поддерживает незавершённый
        текст в режиме streaming и формулы KaTeX.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        children - исходный markdown. isStreaming переключает mode streaming и
        caret.
      </Typography>
    </PageArticle>
  );
}
