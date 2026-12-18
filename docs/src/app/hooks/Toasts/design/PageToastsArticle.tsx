'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageToastsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='useToasts'>
      <Typography variant='tertiary' type='p3'>
        useToasts читает контекст{' '}
        <Link
          href='/providers/toasts'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          ToastsProvider
        </Link>
        {`: { manager, toast }. toast - ToastsApi (default, accent, success, warning, danger, custom, close). Снаружи провайдера хук бросает ошибку.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Для вызова вне React берите{' '}
        <Link
          href='/services/toasts'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          toastsService
        </Link>
        .
      </Typography>
    </PageArticle>
  );
}
