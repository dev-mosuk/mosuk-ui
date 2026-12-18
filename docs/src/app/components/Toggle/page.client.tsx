'use client';

import PageToggleContent from '@/app/components/Toggle/content/PageToggleContent';
import classNames from 'classnames';

type PageToggleClientProps = {
  mainDemoCode: string;
};

export default function PageToggleClient(props: PageToggleClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageToggleContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
