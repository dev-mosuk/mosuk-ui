'use client';

import PageHintContent from '@/app/components/Hint/content/PageHintContent';
import classNames from 'classnames';

type PageHintClientProps = {
  mainDemoCode: string;
};

export default function PageHintClient(props: PageHintClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHintContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
