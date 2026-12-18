'use client';

import PageVideoContent from '@/app/components/Video/content/PageVideoContent';
import classNames from 'classnames';

type PageVideoClientProps = {
  mainDemoCode: string;
};

export default function PageVideoClient(props: PageVideoClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageVideoContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
