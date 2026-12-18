'use client';

import PageListBoxContent from '@/app/components/ListBox/content/PageListBoxContent';
import classNames from 'classnames';

type PageListBoxClientProps = {
  mainDemoCode: string;
};

export default function PageListBoxClient(props: PageListBoxClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageListBoxContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
