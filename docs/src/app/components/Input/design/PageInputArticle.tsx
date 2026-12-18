'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageInputArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Input'>
      <Typography variant='tertiary' type='p3'>
        Input - однострочное текстовое поле: почта, поиск, код, любое короткое
        значение в форме. По умолчанию это нативный input с variant=primary и
        size=9. Оформление задаёт variant; для label, подсказок и ошибок
        используйте{' '}
        <Link
          href='/components/fieldset'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          Fieldset
        </Link>
        , для prefix / postfix -{' '}
        <Link
          href='/components/input-group'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          InputGroup
        </Link>
        . Ниже - контролируемое поле с placeholder.
      </Typography>
    </PageArticle>
  );
}
