'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageVideoSkeleton() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='skeleton' className='scroll-mt-14'>Skeleton</Typography>

      <Demo>
        <PageVideoSkeletonPreview />
        <PageVideoSkeletonCode />
      </Demo>
    </Section>
  );
}

function PageVideoSkeletonPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Skeleton
        className={classNames('w-full max-w-md', 'aspect-video', 'rounded-2xl')}
      />
    </Demo.Preview>
  );
}

function PageVideoSkeletonCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
      <Skeleton className={classNames('w-full max-w-md', 'aspect-video', 'rounded-2xl')} />
  );
};`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
