'use client';

import PageTabsContent from '@/app/components/Tabs/content/PageTabsContent';
import classNames from 'classnames';

type PageTabsClientProps = {
  mainDemoCode: string;
};

export default function PageTabsClient(props: PageTabsClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTabsContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
