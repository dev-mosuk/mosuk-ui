'use client';

import PageSwitchContent from '@/app/components/Switch/content/PageSwitchContent';
import classNames from 'classnames';

type PageSwitchClientProps = {
  mainDemoCode: string;
};

export default function PageSwitchClient(props: PageSwitchClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSwitchContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
