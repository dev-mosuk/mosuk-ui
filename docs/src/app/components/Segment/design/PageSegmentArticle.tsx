'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageSegmentArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Segment'>
      <Typography variant='tertiary' type='p3'>
        {`Segment - сегментированный контрол для выбора одного значения из небольшого набора.
Импортируйте Segment и собирайте части через точечную нотацию: Segment.Button с value и Segment.Indicator под активной кнопкой.
Ниже - способ получения заказа.`}
      </Typography>
    </PageArticle>
  );
}
