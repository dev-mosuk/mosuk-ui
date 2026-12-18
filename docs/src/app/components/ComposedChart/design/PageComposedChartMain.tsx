'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
import { PageComposedChartDataConstants } from '@/app/components/ComposedChart/constants/PageComposedChartData.constant';

type PageComposedChartMainProps = {
  code: string;
};

export default function PageComposedChartMain(props: PageComposedChartMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ComposedChart
      </Typography>

      <Demo>
        <PageComposedChartMainPreview />
        <PageComposedChartMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageComposedChartMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ComposedChart data={PageComposedChartDataConstants} className='h-full w-full'>
        <ComposedChart.Grid vertical={false} />
        <ComposedChart.XAxis dataKey='month' />
        <ComposedChart.YAxis width={30} />
        <ComposedChart.Bar dataKey='revenue' name='Revenue' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <ComposedChart.Line type='monotone' dataKey='target' name='Target' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
        <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
      </ComposedChart>
    </Demo.Preview>
  );
}

function PageComposedChartMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
