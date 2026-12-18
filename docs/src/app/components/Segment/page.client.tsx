'use client';

import PageSegmentContent from '@/app/components/Segment/content/PageSegmentContent';
import classNames from 'classnames';

type PageSegmentClientProps = {
  mainDemoCode: string;
};

export default function PageSegmentClient(props: PageSegmentClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSegmentContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
