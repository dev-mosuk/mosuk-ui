'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageImageArticle() {
  return (
    <PageArticle title='Image'>
      <Typography variant='tertiary' type='p3'>
        {`Image показывает картинку с opt-in Loader и Fallback.
Состав: Image.Loader, Image.View и Image.Fallback. View — static; Loader и Fallback — absolute overlay.
Пока грузится — dots-spotlight в Loader; после load — fade View и dissolve Loader.`}
      </Typography>
    </PageArticle>
  );
}
