'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageStorageLocalArticle() {
  // 0. Рендер
  return (
    <PageArticle title='useStorageLocal'>
      <Typography variant='tertiary' type='p3'>
        {`useStorageLocal держит React state поверх localStorage. create / update / delete пишут в хранилище и в state. read читает напрямую.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Императивный CRUD без подписки на ререндер:{' '}
        <Link
          href='/services/storage/local'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          storageLocalService
        </Link>
        .
      </Typography>
    </PageArticle>
  );
}
