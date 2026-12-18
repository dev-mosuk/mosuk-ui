'use client';

import PageEmptyContent from '@/app/components/Empty/content/PageEmptyContent';
import classNames from 'classnames';

type PageEmptyClientProps = {
  mainDemoCode: string;
};

export default function PageEmptyClient(props: PageEmptyClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageEmptyContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
