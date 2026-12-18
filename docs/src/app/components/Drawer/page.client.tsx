'use client';

import PageDrawerContent from '@/app/components/Drawer/content/PageDrawerContent';
import classNames from 'classnames';

type PageDrawerClientProps = {
  mainDemoCode: string;
};

export default function PageDrawerClient(props: PageDrawerClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageDrawerContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
