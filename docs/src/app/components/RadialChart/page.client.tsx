'use client';

import PageRadialChartContent from '@/app/components/RadialChart/content/PageRadialChartContent';
import classNames from 'classnames';

type PageRadialChartClientProps = {
  mainDemoCode: string;
};

export default function PageRadialChartClient(props: PageRadialChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageRadialChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
