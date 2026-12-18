'use client';

import PageObserverContent from '@/app/components/Observer/content/PageObserverContent';
import classNames from 'classnames';

type PageObserverClientProps = {
  mainDemoCode: string;
};

export default function PageObserverClient(props: PageObserverClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageObserverContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
