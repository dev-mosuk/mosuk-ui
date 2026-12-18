'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageFileArticle() {
  // 0. Рендер
  return (
    <PageArticle title='File'>
      <Typography variant='tertiary' type='p3'>
        {`File показывает превью файла или запасную иконку по расширению.
Состав: File.View и File.Fallback внутри корня. extension на корне питает File.Icon.
Если View не загрузился - виден Fallback с File.Icon.
Ниже - превью и плитка только с иконкой pdf.`}
      </Typography>
    </PageArticle>
  );
}