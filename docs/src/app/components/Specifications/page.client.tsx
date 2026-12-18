'use client';

import PageSpecificationsContent from '@/app/components/Specifications/content/PageSpecificationsContent';
import classNames from 'classnames';

type PageSpecificationsClientProps = {
  mainDemoCode: string;
};

export default function PageSpecificationsClient(props: PageSpecificationsClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSpecificationsContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
