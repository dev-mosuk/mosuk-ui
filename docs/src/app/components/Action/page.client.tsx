'use client';

import PageActionContent from '@/app/components/Action/content/PageActionContent';
import classNames from 'classnames';

type PageActionClientProps = {
  mainDemoCode: string;
};

export default function PageActionClient(props: PageActionClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageActionContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
