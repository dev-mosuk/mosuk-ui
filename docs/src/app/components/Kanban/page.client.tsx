'use client';

import PageKanbanContent from '@/app/components/Kanban/content/PageKanbanContent';
import classNames from 'classnames';

type PageKanbanClientProps = {
  mainDemoCode: string;
};

export default function PageKanbanClient(props: PageKanbanClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageKanbanContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
