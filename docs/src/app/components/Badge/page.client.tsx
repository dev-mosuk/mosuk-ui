'use client';

import PageBadgeContent from '@/app/components/Badge/content/PageBadgeContent';
import classNames from 'classnames';

type PageBadgeClientProps = {
  mainDemoCode: string;
};

export default function PageBadgeClient(props: PageBadgeClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageBadgeContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
