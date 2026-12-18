'use client';

import PagePieChartContent from '@/app/components/PieChart/content/PagePieChartContent';
import classNames from 'classnames';

type PagePieChartClientProps = {
  mainDemoCode: string;
};

export default function PagePieChartClient(props: PagePieChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PagePieChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
