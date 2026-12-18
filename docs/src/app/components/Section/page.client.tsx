'use client';

import PageSectionContent from '@/app/components/Section/content/PageSectionContent';
import classNames from 'classnames';

type PageSectionClientProps = {
  mainDemoCode: string;
};

export default function PageSectionClient(props: PageSectionClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSectionContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
