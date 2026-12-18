'use client';

import PageColorAreaContent from '@/app/components/ColorArea/content/PageColorAreaContent';
import classNames from 'classnames';

type PageColorAreaClientProps = {
  mainDemoCode: string;
};

export default function PageColorAreaClient(props: PageColorAreaClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageColorAreaContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}