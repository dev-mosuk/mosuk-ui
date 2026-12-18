'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageToggleSkeleton() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='skeleton' className='scroll-mt-14'>Skeleton</Typography>

      <Demo>
        <PageToggleSkeletonPreview />
        <PageToggleSkeletonCode />
      </Demo>
    </Section>
  );
}

function PageToggleSkeletonPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center gap-2', 'h-48')}
    >
      <Skeleton className={classNames('h-7 w-24', 'rounded-full')} />
      <Skeleton className={classNames('h-7 w-28', 'rounded-full')} />
      <Skeleton className={classNames('h-7 w-20', 'rounded-full')} />
    </Demo.Preview>
  );
}

function PageToggleSkeletonCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Skeleton className={classNames('h-7 w-24', 'rounded-full')} />
      <Skeleton className={classNames('h-7 w-28', 'rounded-full')} />
      <Skeleton className={classNames('h-7 w-20', 'rounded-full')} />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
