'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageToastArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Toast'>
      <Typography variant='tertiary' type='p3'>
        {`Toast - UI одного тоста. Без toast из менеджера возвращает null.
Стандартные типы рендерит провайдер через Toast.Item. Свой вид - через toastsService.custom или useToasts().toast.custom.`}
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Импорт - @mosuk/ui/components/toast. Очередь -{' '}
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
        .
      </Typography>
    </PageArticle>
  );
}
