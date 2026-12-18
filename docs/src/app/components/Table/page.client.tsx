'use client';

import PageTableContent from '@/app/components/Table/content/PageTableContent';
import classNames from 'classnames';

type PageTableClientProps = {
  mainDemoCode: string;
};

export default function PageTableClient(props: PageTableClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTableContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
