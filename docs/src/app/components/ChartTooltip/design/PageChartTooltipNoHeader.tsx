'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageChartTooltipDataConstants } from '@/app/components/ChartTooltip/constants/PageChartTooltipData.constant';

export default function PageChartTooltipNoHeader() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='no-header' className='scroll-mt-14'>
        No header
      </Typography>

      <Demo>
        <PageChartTooltipNoHeaderPreview />
        <PageChartTooltipNoHeaderCode />
      </Demo>
    </Section>
  );
}

function PageChartTooltipNoHeaderPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageChartTooltipDataConstants} className='h-full w-full'>
        <BarChart.Grid vertical={false} />
        <BarChart.XAxis dataKey='month' />
        <BarChart.YAxis width={30} />
        <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent isHeaderHidden />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageChartTooltipNoHeaderCode() {
  // 0. Данные
  const code = `<BarChart.TooltipContent isHeaderHidden />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
