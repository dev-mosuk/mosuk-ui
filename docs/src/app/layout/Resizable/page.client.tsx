'use client';

import PageResizableContent from '@/app/layout/Resizable/content/PageResizableContent';
import classNames from 'classnames';

type PageResizableClientProps = {
  mainDemoCode: string;
};

export default function PageResizableClient(props: PageResizableClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageResizableContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
