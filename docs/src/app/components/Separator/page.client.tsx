'use client';

import PageSeparatorContent from '@/app/components/Separator/content/PageSeparatorContent';
import classNames from 'classnames';

type PageSeparatorClientProps = {
  mainDemoCode: string;
};

export default function PageSeparatorClient(props: PageSeparatorClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSeparatorContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
