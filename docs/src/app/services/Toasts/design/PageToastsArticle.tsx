'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageToastsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='toastsService'>
      <Typography variant='tertiary' type='p3'>
        toastsService - singleton с тем же API, что{' '}
        <Link
          href='/hooks/toasts'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          useToasts().toast
        </Link>
        {`. Работает вне React после монтирования `}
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
        {`. ENUMS: ToastsService.ENUMS.Type и Variant.`}
      </Typography>
    </PageArticle>
  );
}
