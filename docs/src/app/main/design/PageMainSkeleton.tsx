'use client';

import { Article } from '@/shared/app/components/Article';
import { Demo } from '@/shared/app/components/Demo';
import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageMainSkeleton() {
  // 0. Рендер
  return (
    <Section>
      <Article>
        <Typography type='h4' id='skeleton' className='scroll-mt-14'>Парный skeleton</Typography>

        <Typography variant='tertiary' type='p2'>
          У контрола есть соседний export skeleton с теми же module-классами,
          чтобы место на экране не прыгало. Базовый примитив -{' '}
          <Link
            href='/components/core/skeleton'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Skeleton
          </Link>
          . Пара к кнопке - Skeleton в конце страницы{' '}
          <Link
            href='/components/button'
            className={classNames(
              'text-primary-500',
              'duration-200',
              'hover:text-primary-600',
            )}
          >
            Button
          </Link>
          , путь импорта @mosuk/ui/components/skeleton
        </Typography>
      </Article>

      <Demo>
        <PageMainSkeletonPreview />
        <PageMainSkeletonCode />
      </Demo>
    </Section>
  );
}

function PageMainSkeletonPreview() {
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-4', 'h-48')}
    >
      <Button
        className={classNames(
          'group/button',
          'w-fit',
          'button-8',
          'action-fill-primary-500',
        )}
      >
        <ShoppingCart strokeWidth={1.5} className={classNames('text-white')} />

        <span className={classNames('text-white', 'font-light')}>
          В корзину
        </span>
      </Button>

      <Skeleton
        className={classNames(
          'group/button',
          'w-fit',
          'button-8',
          'action-fill-primary-500',
          'pointer-events-none',
        )}
      >
        <ShoppingCart strokeWidth={1.5} className={classNames('text-white')} />

        <span className={classNames('text-white', 'font-light')}>
          В корзину
        </span>
      </Skeleton>
    </Demo.Preview>
  );
}

function PageMainSkeletonCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button
        className={classNames(
          'button-8',
          'action-fill-primary-500',
        )}
      >
        <ShoppingCart strokeWidth={1.5} />
        <span className={classNames('text-white')}>В корзину</span>
      </Button>

      <Skeleton
        className={classNames(
          'button-8',
          'action-fill-primary-500',
        )}
      >
        <ShoppingCart strokeWidth={1.5} />
        <span className={classNames('text-white')}>В корзину</span>
      </Skeleton>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
