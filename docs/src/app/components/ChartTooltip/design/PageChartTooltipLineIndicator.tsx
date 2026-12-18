'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageChartTooltipDataConstants } from '@/app/components/ChartTooltip/constants/PageChartTooltipData.constant';

export default function PageChartTooltipLineIndicator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='line-indicator' className='scroll-mt-14'>
        Line indicator
      </Typography>

      <Demo>
        <PageChartTooltipLineIndicatorPreview />
        <PageChartTooltipLineIndicatorCode />
      </Demo>
    </Section>
  );
}

function PageChartTooltipLineIndicatorPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <LineChart data={PageChartTooltipDataConstants} className='h-full w-full'>
        <LineChart.Grid vertical={false} />
        <LineChart.XAxis dataKey='month' />
        <LineChart.YAxis width={30} />
        <LineChart.Line type='monotone' dataKey='mobile' name='Mobile' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
        <LineChart.Line type='monotone' dataKey='desktop' name='Desktop' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
        <LineChart.Tooltip content={<LineChart.TooltipContent indicator='line' />} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageChartTooltipLineIndicatorCode() {
  // 0. Данные
  const code = `<LineChart.TooltipContent indicator='line' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
