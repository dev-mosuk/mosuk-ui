'use client';

import PageInputGroupContent from '@/app/components/InputGroup/content/PageInputGroupContent';
import classNames from 'classnames';

type PageInputGroupClientProps = {
  mainDemoCode: string;
};

export default function PageInputGroupClient(props: PageInputGroupClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageInputGroupContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
