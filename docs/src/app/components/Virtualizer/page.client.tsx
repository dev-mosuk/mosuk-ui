'use client';

import PageVirtualizerContent from '@/app/components/Virtualizer/content/PageVirtualizerContent';
import classNames from 'classnames';

type PageVirtualizerClientProps = {
  mainDemoCode: string;
};

export default function PageVirtualizerClient(props: PageVirtualizerClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageVirtualizerContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
