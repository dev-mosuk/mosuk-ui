'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';
import { Input } from '@mosuk/ui/components/Input';

export default function PageMainEntries() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='entries' className='scroll-mt-14'>Отдельные входы вместо пропов</Typography>

        <Typography variant='tertiary' type='p2'>
          Маска и поиск - не флаги одного Input, а свои пути пакета. Базовый{' '}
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
          ,{' '}
          <Link
            href='/components/actions/input/mask'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Mask
          </Link>
          ,{' '}
          <Link
            href='/components/actions/input/mask/phone'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Phone
          </Link>
          ,{' '}
          <Link
            href='/components/actions/input/mask/date'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Date
          </Link>
          ,{' '}
          <Link
            href='/components/actions/input/search'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Search
          </Link>
          . Для текста - отдельно{' '}
          <Link
            href='/components/actions/textarea'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Textarea
          </Link>{' '}
          и{' '}
          <Link
            href='/components/actions/textarea/autosize'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Autosize
          </Link>
          . Неиспользуемый вход не попадает в сборку.
        </Typography>
      </Article>

      <Demo>
        <PageMainEntriesPreview />
        <PageMainEntriesCode />
      </Demo>
    </Section>
  );
}

function PageMainEntriesPreview() {
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'h-64',
      )}
    >
      <Input
        type='text'
        placeholder='Обычный Input'
        className={classNames(
          'input-8',
          'w-64',
          'action-outline-gray-200',
          'text-black font-light',
        )}
      />

      <Input
        type='tel'
        placeholder='+7 (999) 999-99-99'
        className={classNames(
          'input-8',
          'w-64',
          'action-outline-gray-200',
          'text-black font-light',
        )}
      />

      <Input
        type='search'
        placeholder='Поиск'
        className={classNames(
          'input-8',
          'w-64',
          'action-outline-gray-200',
          'text-black font-light',
        )}
      />
    </Demo.Preview>
  );
}

function PageMainEntriesCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Input placeholder="Обычный Input" className="input-8" />

      <Input
        as={InputMaskPhone}
        placeholder="+7 (999) 999-99-99"
        className="input-8"
      />

      <Input placeholder="Поиск" className="input-8" />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
