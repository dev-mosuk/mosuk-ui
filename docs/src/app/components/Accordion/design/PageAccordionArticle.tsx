'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageAccordionArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Accordion'>
      <Typography variant='tertiary' type='p3'>
        {`Accordion - раскрывающиеся панели на Base UI.
Корень держит value, Item - секция, Header открывает панель, Content - тело.
Chevron в Header крутится через data-panel-open.`}
      </Typography>
    </PageArticle>
  );
}
