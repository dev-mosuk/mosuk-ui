'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageSkeletonGrid() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='grid' className='scroll-mt-14'>Grid</Typography>

      <Demo>
        <PageSkeletonGridPreview />
        <PageSkeletonGridCode />
      </Demo>
    </Section>
  );
}

const CARDS = [0, 1, 2, 3] as const;

function PageSkeletonGridPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <div
        className={classNames('grid grid-cols-2', 'w-full max-w-md', 'gap-4')}
      >
        {CARDS.map((_, index) => (
          <div
            key={index}
            className={classNames(
              'flex flex-col',
              'gap-3',
              'p-3',
              'rounded-2xl',
              'border border-gray-100',
              'bg-white',
            )}
          >
            <Skeleton className={classNames('w-full h-24', 'rounded-xl')} />
            <Skeleton className={classNames('w-3/5 h-3', 'rounded-full')} />
            <Skeleton className={classNames('w-4/5 h-3', 'rounded-full')} />
          </div>
        ))}
      </div>
    </Demo.Preview>
  );
}

function PageSkeletonGridCode() {
  // 0. Данные
  const code = `
const cards = [0, 1, 2, 3] as const;

export default function Example() {
  return (
    <div className={classNames('grid grid-cols-2', 'w-full max-w-md', 'gap-4')}>
      {cards.map((_, index) => (
        <div
          key={index}
          className={classNames(
            'flex flex-col',
            'gap-3',
            'p-3',
            'rounded-2xl',
            'border border-gray-100',
            'bg-white',
          )}
        >
          <Skeleton className={classNames('w-full h-24', 'rounded-xl')} />
          <Skeleton className={classNames('w-3/5 h-3', 'rounded-full')} />
          <Skeleton className={classNames('w-4/5 h-3', 'rounded-full')} />
        </div>
      ))}
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
