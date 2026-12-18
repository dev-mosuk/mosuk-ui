'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageSkeletonProfile() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='profile' className='scroll-mt-14'>User Profile</Typography>

      <Demo>
        <PageSkeletonProfilePreview />
        <PageSkeletonProfileCode />
      </Demo>
    </Section>
  );
}

function PageSkeletonProfilePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <div
        className={classNames('flex items-center', 'w-full max-w-md', 'gap-4')}
      >
        <Skeleton className={classNames('size-12', 'rounded-full')} />

        <div className={classNames('flex flex-col flex-1', 'min-w-0', 'gap-2')}>
          <Skeleton className={classNames('w-2/5 h-4', 'rounded-full')} />
          <Skeleton className={classNames('w-3/5 h-3', 'rounded-full')} />
          <Skeleton className={classNames('w-4/5 h-3', 'rounded-full')} />
        </div>
      </div>
    </Demo.Preview>
  );
}

function PageSkeletonProfileCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <div className={classNames('flex items-center', 'w-full max-w-md', 'gap-4')}>
      <Skeleton className={classNames('size-12', 'rounded-full')} />

      <div className={classNames('flex flex-col flex-1', 'gap-2')}>
        <Skeleton className={classNames('w-2/5 h-4', 'rounded-full')} />
        <Skeleton className={classNames('w-3/5 h-3', 'rounded-full')} />
        <Skeleton className={classNames('w-4/5 h-3', 'rounded-full')} />
      </div>
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
