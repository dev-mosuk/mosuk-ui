'use client';

import PageColorFieldContent from '@/app/components/ColorField/content/PageColorFieldContent';
import classNames from 'classnames';

type PageColorFieldClientProps = {
  mainDemoCode: string;
};

export default function PageColorFieldClient(props: PageColorFieldClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageColorFieldContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}