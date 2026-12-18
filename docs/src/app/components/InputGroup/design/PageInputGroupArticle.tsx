'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageInputGroupArticle() {
  // 0. Рендер
  return (
    <PageArticle title='InputGroup'>
      <Typography variant='tertiary' type='p3'>
        InputGroup оборачивает{' '}
        <Link
          href='/components/input'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          Input
        </Link>{' '}
        слотами Prefix и Postfix: иконка, единица измерения или кнопка рядом с
        полем. Label и ошибки - через{' '}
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
        . Ниже - группа с иконкой поиска.
      </Typography>
    </PageArticle>
  );
}
