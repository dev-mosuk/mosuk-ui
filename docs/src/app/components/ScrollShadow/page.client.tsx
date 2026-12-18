'use client';

import PageScrollShadowContent from '@/app/components/ScrollShadow/content/PageScrollShadowContent';
import classNames from 'classnames';

type PageScrollShadowClientProps = {
  mainDemoCode: string;
};

export default function PageScrollShadowClient(props: PageScrollShadowClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageScrollShadowContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
