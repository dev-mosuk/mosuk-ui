'use client';

import PageComposedChartContent from '@/app/components/ComposedChart/content/PageComposedChartContent';
import classNames from 'classnames';

type PageComposedChartClientProps = {
  mainDemoCode: string;
};

export default function PageComposedChartClient(props: PageComposedChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageComposedChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
