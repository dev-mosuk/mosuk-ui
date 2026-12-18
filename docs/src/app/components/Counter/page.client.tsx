'use client';

import PageCounterContent from '@/app/components/Counter/content/PageCounterContent';
import classNames from 'classnames';

type PageCounterClientProps = {
  mainDemoCode: string;
};

export default function PageCounterClient(props: PageCounterClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageCounterContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
