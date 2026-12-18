'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageYandexMapArticle() {
  // 0. Рендер
  return (
    <PageArticle title='YandexMap'>
      <Typography variant='tertiary' type='p3'>
        {`YandexMap - оболочка JS API 3.0. Живую карту на этой странице не монтируем: нужен apiKey провайдера.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Ключ передают в{' '}
        <Link
          href='/providers/yandex-map'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          YandexMapProvider
        </Link>
        {`. Слои: Default.Scheme.Layer, Default.Features.Layer, Controls.Zoom, Marker, Feature.`}
      </Typography>
    </PageArticle>
  );
}
