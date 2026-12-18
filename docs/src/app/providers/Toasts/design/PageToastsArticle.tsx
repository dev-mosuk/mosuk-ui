'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageToastsArticle() {
  // 0. Рендер
  return (
    <PageArticle title='ToastsProvider'>
      <Typography variant='tertiary' type='p3'>
        ToastsProvider поднимает очередь тостов на корень приложения. Без него
        нельзя показать уведомление через{' '}
        <Link
          href='/hooks/toasts'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          useToasts
        </Link>
        ,{' '}
        <Link
          href='/services/toasts'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          toastsService
        </Link>{' '}
        или кастомный{' '}
        <Link
          href='/components/toast'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          Toast
        </Link>
        .
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Context: { manager, toast }. Список рисует Toast.Item для стандартных типов и клонирует custom Toast. Viewport - у нижнего края.`}
      </Typography>
    </PageArticle>
  );
}
