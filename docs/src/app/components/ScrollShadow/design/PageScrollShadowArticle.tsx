'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageScrollShadowArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ScrollShadow'>
      <Typography variant='tertiary' type='p3'>
        {`ScrollShadow показывает fade на краях, когда контент можно прокрутить.
Overflow и маска задаются самим компонентом по orientation.`}
      </Typography>
    </PageArticle>
  );
}
