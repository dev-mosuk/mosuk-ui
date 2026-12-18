'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageStorageLocalArticle() {
  // 0. Рендер
  return (
    <PageArticle title='storageLocalService'>
      <Typography variant='tertiary' type='p3'>
        {`storageLocalService - императивный CRUD localStorage. Нет React state: вызов не вызывает ререндер сам по себе. В выборе ПВЗ CDEK так же пишут выбранный пункт императивно, без подписки UI.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Подписка UI:{' '}
        <Link
          href='/hooks/storage/local'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          useStorageLocal
        </Link>
        .
      </Typography>
    </PageArticle>
  );
}
