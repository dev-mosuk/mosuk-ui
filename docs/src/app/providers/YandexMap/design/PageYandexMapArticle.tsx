'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageYandexMapArticle() {
  // 0. Рендер
  return (
    <PageArticle title='YandexMapProvider'>
      <Typography variant='tertiary' type='p3'>
        {`YandexMapProvider загружает JS API по apiKey (lazy). Без провайдера карта не инициализируется. Карта:`}{' '}
        <Link
          href='/blocks/yandex-map'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          YandexMap
        </Link>
        .
      </Typography>
    </PageArticle>
  );
}
