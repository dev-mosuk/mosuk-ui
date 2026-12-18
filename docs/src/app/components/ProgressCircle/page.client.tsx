'use client';

import PageProgressCircleContent from '@/app/components/ProgressCircle/content/PageProgressCircleContent';
import classNames from 'classnames';

type PageProgressCircleClientProps = {
  mainDemoCode: string;
};

export default function PageProgressCircleClient(props: PageProgressCircleClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageProgressCircleContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
