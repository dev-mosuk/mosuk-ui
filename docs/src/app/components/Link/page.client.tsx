'use client';

import PageLinkContent from '@/app/components/Link/content/PageLinkContent';
import classNames from 'classnames';

type PageLinkClientProps = {
  mainDemoCode: string;
};

export default function PageLinkClient(props: PageLinkClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageLinkContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
