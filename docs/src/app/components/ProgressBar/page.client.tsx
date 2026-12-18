'use client';

import PageProgressBarContent from '@/app/components/ProgressBar/content/PageProgressBarContent';
import classNames from 'classnames';

type PageProgressBarClientProps = {
  mainDemoCode: string;
};

export default function PageProgressBarClient(props: PageProgressBarClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageProgressBarContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
