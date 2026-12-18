'use client';

import PageCodeContent from '@/app/components/Code/content/PageCodeContent';
import classNames from 'classnames';

type PageCodeClientProps = {
  mainDemoCode: string;
};

export default function PageCodeClient(props: PageCodeClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageCodeContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
