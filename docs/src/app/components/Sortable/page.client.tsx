'use client';

import PageSortableContent from '@/app/components/Sortable/content/PageSortableContent';
import classNames from 'classnames';

type PageSortableClientProps = {
  mainDemoCode: string;
};

export default function PageSortableClient(props: PageSortableClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSortableContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
