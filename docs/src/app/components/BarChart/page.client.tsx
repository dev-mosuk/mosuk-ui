'use client';

import PageBarChartContent from '@/app/components/BarChart/content/PageBarChartContent';
import classNames from 'classnames';

type PageBarChartClientProps = {
  mainDemoCode: string;
};

export default function PageBarChartClient(props: PageBarChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageBarChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
