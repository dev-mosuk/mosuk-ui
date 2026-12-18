'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageMainAs() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

        <Typography variant='tertiary' type='p2'>
          Prop as меняет тег, классы остаются. На{' '}
          <Link
            href='/components/button'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Button
          </Link>{' '}
          это button по умолчанию, Link из next/link или span. Тот же контракт у{' '}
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
            href='/components/core/skeleton'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Skeleton
          </Link>{' '}
          и{' '}
          <Link
            href='/components/overlays/observer'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Observer
          </Link>
          .
        </Typography>
      </Article>

      <Demo>
        <PageMainAsPreview />
        <PageMainAsCode />
      </Demo>
    </Section>
  );
}

function PageMainAsPreview() {
  // 0. Данные
  const items = [
    {
      name: 'Кнопка',
      as: 'button',
      asHint: 'as="button"',
    },
    {
      name: 'Ссылка',
      as: 'a',
      asHint: 'as="a"',
    },
    {
      name: 'Span',
      as: 'span',
      asHint: 'as="span"',
    },
  ];

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          Тег
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Button
                  as={item.as as any}
                  className={classNames(
                    'button-8',
                    'action-fill-primary-500 text-white',
                  )}
                >
                  {item.name}
                </Button>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.asHint}
                </Typography>
              </div>
            </li>

            {index !== items.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageMainAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button
        as="button"
        className={classNames(
          'button-8',
          'action-fill-primary-500 text-white',
        )}
      >
        Кнопка
      </Button>

      <Button
        as={Link}
        href="/components/button"
        className={classNames(
          'button-8',
          'action-fill-primary-500 text-white',
        )}
      >
        Ссылка
      </Button>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
