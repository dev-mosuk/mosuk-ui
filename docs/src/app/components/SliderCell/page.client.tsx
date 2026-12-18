'use client';

import PageSliderCellContent from '@/app/components/SliderCell/content/PageSliderCellContent';
import classNames from 'classnames';

type PageSliderCellClientProps = {
  mainDemoCode: string;
};

export default function PageSliderCellClient(props: PageSliderCellClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSliderCellContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
