'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageTbankTerminalSkeleton() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='skeleton' className='scroll-mt-14'>Skeleton</Typography>

      <Demo>
        <PageTbankTerminalSkeletonPreview />
        <PageTbankTerminalSkeletonCode />
      </Demo>
    </Section>
  );
}

function PageTbankTerminalSkeletonPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-64')}
    >
      <div
        className={classNames(
          'flex flex-col gap-3',
          'w-full max-w-md',
          'p-4',
          'rounded-2xl',
          'border border-gray-100',
        )}
      >
        <Skeleton className={classNames('w-2/3 h-4', 'rounded-full')} />
        <Skeleton className={classNames('w-full h-32', 'rounded-xl')} />
        <Skeleton className={classNames('w-full h-10', 'rounded-lg')} />
      </div>
    </Demo.Preview>
  );
}

function PageTbankTerminalSkeletonCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <div className={classNames('flex flex-col gap-3', 'w-full max-w-md', 'p-4', 'rounded-2xl', 'border border-gray-100')}>
      <Skeleton className={classNames('w-2/3 h-4', 'rounded-full')} />
      <Skeleton className={classNames('w-full h-32', 'rounded-xl')} />
      <Skeleton className={classNames('w-full h-10', 'rounded-lg')} />
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
