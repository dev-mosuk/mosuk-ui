'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageScreenSizeArticle() {
  // 0. Рендер
  return (
    <PageArticle title='useScreenSize'>
      <Typography variant='tertiary' type='p3'>
        useScreenSize читает ширину окна и возвращает ближайший размер из шкалы 2xs-2xl. Флаги isMobile, isTablet и isDesktop считаются от этой шкалы.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        isMobile - ширина меньше sm (640). isTablet - от sm до lg. isDesktop - lg (1024) и шире. На сервере размер начинается с 2xs и обновляется после монтирования.
      </Typography>
    </PageArticle>
  );
}
