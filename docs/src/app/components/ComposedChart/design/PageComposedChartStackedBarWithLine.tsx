'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
import { PageComposedChartDataConstants } from '@/app/components/ComposedChart/constants/PageComposedChartData.constant';

export default function PageComposedChartStackedBarWithLine() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='stacked-bar-with-line' className='scroll-mt-14'>
        Stacked bar with line
      </Typography>

      <Demo>
        <PageComposedChartStackedBarWithLinePreview />
        <PageComposedChartStackedBarWithLineCode />
      </Demo>
    </Section>
  );
}

function PageComposedChartStackedBarWithLinePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ComposedChart data={PageComposedChartDataConstants} className='h-full w-full'>
        <ComposedChart.Grid vertical={false} />
        <ComposedChart.XAxis dataKey='month' />
        <ComposedChart.YAxis width={30} />
        <ComposedChart.Bar dataKey='mobile' stackId='a' fill='var(--color-chart-1)' />
        <ComposedChart.Bar dataKey='desktop' stackId='a' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <ComposedChart.Line type='monotone' dataKey='desktop' stroke='var(--color-chart-3)' strokeWidth={2} dot={false} />
        <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
      </ComposedChart>
    </Demo.Preview>
  );
}

function PageComposedChartStackedBarWithLineCode() {
  // 0. Данные
  const code = `<ComposedChart.Bar dataKey='mobile' stackId='a' fill='var(--color-chart-1)' />
<ComposedChart.Bar dataKey='desktop' stackId='a' fill='var(--color-chart-2)' />
<ComposedChart.Line dataKey='desktop' stroke='var(--color-chart-3)' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
