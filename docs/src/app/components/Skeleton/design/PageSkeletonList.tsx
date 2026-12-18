'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageSkeletonList() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='list' className='scroll-mt-14'>List Items</Typography>

      <Demo>
        <PageSkeletonListPreview />
        <PageSkeletonListCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [0, 1, 2] as const;

function PageSkeletonListPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <ul
        className={classNames(
          'flex flex-col',
          'w-full max-w-md',
          'gap-4',
          'm-0',
          'p-0',
          'list-none',
        )}
      >
        {ITEMS.map((_, index) => (
          <li key={index} className={classNames('flex items-center', 'gap-3')}>
            <Skeleton className={classNames('size-10', 'rounded-full')} />
            <div
              className={classNames('flex flex-col flex-1', 'min-w-0', 'gap-2')}
            >
              <Skeleton className={classNames('w-2/5 h-3', 'rounded-full')} />
              <Skeleton className={classNames('w-4/5 h-3', 'rounded-full')} />
            </div>
          </li>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageSkeletonListCode() {
  // 0. Данные
  const code = `
const items = [0, 1, 2] as const;

export default function Example() {
  return (
    <ul className={classNames('flex flex-col', 'w-full max-w-md', 'gap-4')}>
      {items.map((_, index) => (
        <li key={index} className={classNames('flex items-center', 'gap-3')}>
          <Skeleton className={classNames('size-10', 'rounded-full')} />
          <div className={classNames('flex flex-col flex-1', 'gap-2')}>
            <Skeleton className={classNames('w-2/5 h-3', 'rounded-full')} />
            <Skeleton className={classNames('w-4/5 h-3', 'rounded-full')} />
          </div>
        </li>
      ))}
    </ul>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
