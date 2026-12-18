'use client';

import { PageArticle } from '@/shared/app/components/PageArticle';
import classNames from 'classnames';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageTextareaArticle() {
  // 0. Рендер
  return (
    <PageArticle title='Textarea'>
      <Typography variant='tertiary' type='p3'>
        Textarea - многострочное текстовое поле: комментарий, описание, любой
        длинный текст в форме. Twin{' '}
        <Link
          href='/components/input'
          className={classNames(
            'text-primary-500',
            'duration-200',
            'hover:text-primary-600',
          )}
        >
          Input
        </Link>
        : те же variant, size, press, animation и is*. По умолчанию
        variant=primary и size=9. Ширина 100%, resize отключён. Label, подсказки
        и ошибки - через{' '}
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
        , prefix / postfix - через{' '}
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
        . Ниже - базовое поле с placeholder.
      </Typography>
    </PageArticle>
  );
}
