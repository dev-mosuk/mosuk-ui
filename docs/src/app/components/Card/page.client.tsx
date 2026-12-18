'use client';

import PageCardContent from '@/app/components/Card/content/PageCardContent';
import classNames from 'classnames';

type PageCardClientProps = {
  mainDemoCode: string;
};

export default function PageCardClient(props: PageCardClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageCardContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
