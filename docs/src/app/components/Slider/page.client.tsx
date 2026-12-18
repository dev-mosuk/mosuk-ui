'use client';

import PageSliderContent from '@/app/components/Slider/content/PageSliderContent';
import classNames from 'classnames';

type PageSliderClientProps = {
  mainDemoCode: string;
};

export default function PageSliderClient(props: PageSliderClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSliderContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
