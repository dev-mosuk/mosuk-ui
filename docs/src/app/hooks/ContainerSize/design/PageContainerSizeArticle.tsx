'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageContainerSizeArticle() {
  // 0. Рендер
  return (
    <PageArticle title='useContainerSize'>
      <Typography variant='tertiary' type='p3'>
        useContainerSize читает ширину элемента через ResizeObserver и возвращает
        ближайший размер из шкалы 13xs-7xl плюс флаги is13xs-is7xl.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        В отличие от useScreenSize измеряется контейнер, а не окно. Передайте
        RefObject на элемент.
      </Typography>
    </PageArticle>
  );
}
