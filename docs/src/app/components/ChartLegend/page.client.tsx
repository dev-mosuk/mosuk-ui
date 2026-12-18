'use client';

import PageChartLegendContent from '@/app/components/ChartLegend/content/PageChartLegendContent';
import classNames from 'classnames';

type PageChartLegendClientProps = {
  mainDemoCode: string;
};

export default function PageChartLegendClient(props: PageChartLegendClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageChartLegendContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
