'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageSpecificationsSkeleton() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='skeleton' className='scroll-mt-14'>
        Skeleton
      </Typography>

      <Demo>
        <PageSpecificationsSkeletonPreview />
        <PageSpecificationsSkeletonCode />
      </Demo>
    </Section>
  );
}

function PageSpecificationsSkeletonPreview() {
  // 0. Данные
  const items = [0, 1, 2];

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Skeleton className={classNames('w-full max-w-xl')}>
        {items.map((_, index) => (
          <Skeleton key={index}>
            <Skeleton />
            <Skeleton />
          </Skeleton>
        ))}
      </Skeleton>
    </Demo.Preview>
  );
}

function PageSpecificationsSkeletonCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const items = [0, 1, 2];

  return (
    <Skeleton className={classNames('w-full max-w-xl')}>
      {items.map((_, index) => (
        <Skeleton key={index}>
          <Skeleton />
          <Skeleton />
        </Skeleton>
      ))}
    </Skeleton>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
