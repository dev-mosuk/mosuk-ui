'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageYandexMetrikaArticle() {
  // 0. Рендер
  return (
    <PageArticle title='YandexMetrikaProvider'>
      <Typography variant='tertiary' type='p3'>
        {`YandexMetrikaProvider подключает счётчик по id. Отдельного компонента Метрики в пакете нет: только этот провайдер.`}
      </Typography>
    </PageArticle>
  );
}
