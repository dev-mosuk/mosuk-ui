'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageTabsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Tabs'>
      <Typography variant='tertiary' type='p3'>
        {`Tabs переключают панели контента.
Header держит Indicator и Item, Content - панели через Swiper.
variant, orientation и size задаются на корне.`}
      </Typography>
    </PageArticle>
  );
}
