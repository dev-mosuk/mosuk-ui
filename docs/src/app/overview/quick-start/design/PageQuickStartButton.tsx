'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import dedent from 'dedent';
import { Plus } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';

export default function PageQuickStartButton() {
  // 0. Данные
  const code = dedent`
    import { Plus } from 'lucide-react';
    import { Button } from '@mosuk/ui/components/Button';

    <Button variant='primary' size={8}>
      <Plus strokeWidth={2} />
      Добавить
    </Button>
  `;

  // 1. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='button' className='scroll-mt-14'>
          Первый Button
        </Typography>
        <Typography variant='tertiary' type='p2'>
          Импорт с subpath. Подпись - строка, не Typography внутри. Иконка без{' '}
          <code>shrink-0</code> / <code>size-*</code>. Подробнее -{' '}
          <Link
            href='/overview/handbook/composition'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Composition
          </Link>{' '}
          и{' '}
          <Link
            href='/components/Button'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Button
          </Link>
          .
        </Typography>
      </Article>
      <Demo>
        <Demo.Preview className={classNames('flex items-center gap-3')}>
          <Button variant='primary' size={8}>
            <Plus strokeWidth={2} />
            Добавить
          </Button>
        </Demo.Preview>
        <Demo.Code language='tsx' code={code} />
      </Demo>
    </Section>
  );
}
