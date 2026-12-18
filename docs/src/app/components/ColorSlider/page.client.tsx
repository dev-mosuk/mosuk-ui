'use client';

import PageColorSliderContent from '@/app/components/ColorSlider/content/PageColorSliderContent';
import classNames from 'classnames';

type PageColorSliderClientProps = {
  mainDemoCode: string;
};

export default function PageColorSliderClient(props: PageColorSliderClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageColorSliderContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}