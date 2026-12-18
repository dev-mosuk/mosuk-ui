'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageUploadArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Upload'>
      <Typography variant='tertiary' type='p3'>
        {`Upload выбирает файлы через скрытый input.
Слои: Upload и Upload.Open. onChange, accept и multiple - на корне.`}
      </Typography>
    </PageArticle>
  );
}
