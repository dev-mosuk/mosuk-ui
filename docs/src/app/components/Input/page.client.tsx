'use client';

import PageInputContent from '@/app/components/Input/content/PageInputContent';
import classNames from 'classnames';

type PageInputClientProps = {
  mainDemoCode: string;
};

export default function PageInputClient(props: PageInputClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageInputContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
