'use client';

import PageChartTooltipContent from '@/app/components/ChartTooltip/content/PageChartTooltipContent';
import classNames from 'classnames';

type PageChartTooltipClientProps = {
  mainDemoCode: string;
};

export default function PageChartTooltipClient(props: PageChartTooltipClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageChartTooltipContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
