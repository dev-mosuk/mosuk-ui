'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

type PageSkeletonMainProps = {
  code: string;
};

export default function PageSkeletonMain(props: PageSkeletonMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Skeleton</Typography>

      <Demo>
        <PageSkeletonMainPreview />
        <PageSkeletonMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSkeletonMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <div className={classNames('flex flex-col', 'w-full max-w-md', 'gap-3')}>
        <Skeleton className={classNames('w-2/5 h-5', 'rounded-full')} />
        <Skeleton className={classNames('w-full h-4', 'rounded-full')} />
        <Skeleton className={classNames('w-4/5 h-4', 'rounded-full')} />
        <Skeleton className={classNames('w-3/5 h-4', 'rounded-full')} />
      </div>
    </Demo.Preview>
  );
}

function PageSkeletonMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
