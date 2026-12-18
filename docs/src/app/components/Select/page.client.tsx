'use client';

import PageSelectContent from '@/app/components/Select/content/PageSelectContent';
import classNames from 'classnames';

type PageSelectClientProps = {
  mainDemoCode: string;
};

export default function PageSelectClient(props: PageSelectClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSelectContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
