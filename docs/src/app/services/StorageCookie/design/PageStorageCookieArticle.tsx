'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageStorageCookieArticle() {
  // 0. Рендер
  return (
    <PageArticle title='storageCookieService'>
      <Typography variant='tertiary' type='p3'>
        {`storageCookieService - императивный CRUD cookie. Нет React state: вызов не вызывает ререндер сам по себе.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Подписка UI:{' '}
        <Link
          href='/hooks/storage/cookie'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          useStorageCookie
        </Link>
        .
      </Typography>
    </PageArticle>
  );
}
