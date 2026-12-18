'use client';

import PageColorSwatchContent from '@/app/components/ColorSwatch/content/PageColorSwatchContent';
import classNames from 'classnames';

type PageColorSwatchClientProps = {
  mainDemoCode: string;
};

export default function PageColorSwatchClient(props: PageColorSwatchClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageColorSwatchContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}