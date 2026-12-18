'use client';

import PageSkeletonContent from '@/app/components/Skeleton/content/PageSkeletonContent';
import classNames from 'classnames';

type PageSkeletonClientProps = {
  mainDemoCode: string;
};

export default function PageSkeletonClient(props: PageSkeletonClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSkeletonContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
