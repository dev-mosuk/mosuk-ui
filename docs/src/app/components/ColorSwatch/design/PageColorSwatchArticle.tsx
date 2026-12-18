'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSwatchArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ColorSwatch'>
      <Typography variant='tertiary' type='p3'>
        {`ColorSwatch - превью цвета в виде кружка или квадрата с шахматным фоном для альфа-канала.
Размер size и форма shape задают data-атрибуты для темы. Prop color принимает объект Color из react-stately.`}
      </Typography>
    </PageArticle>
  );
}