'use client';

import PageTypographyContent from '@/app/components/Typography/content/PageTypographyContent';
import classNames from 'classnames';

type PageTypographyClientProps = {
  mainDemoCode: string;
};

export default function PageTypographyClient(props: PageTypographyClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTypographyContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
