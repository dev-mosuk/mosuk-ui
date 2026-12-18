'use client';

import PageContextMenuContent from '@/app/components/ContextMenu/content/PageContextMenuContent';
import classNames from 'classnames';

type PageContextMenuClientProps = {
  mainDemoCode: string;
};

export default function PageContextMenuClient(props: PageContextMenuClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageContextMenuContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
