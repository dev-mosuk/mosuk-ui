'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageLineChartDataConstants } from '@/app/components/LineChart/constants/PageLineChartData.constant';

export default function PageLineChartMultiColors() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='multi-colors' className='scroll-mt-14'>
        Multi colors
      </Typography>

      <Demo>
        <PageLineChartMultiColorsPreview />
        <PageLineChartMultiColorsCode />
      </Demo>
    </Section>
  );
}

function PageLineChartMultiColorsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <LineChart data={PageLineChartDataConstants} className='h-full w-full'>
        <LineChart.Grid vertical={false} />
        <LineChart.XAxis dataKey='month' />
        <LineChart.YAxis width={30} />
        <LineChart.Line type='monotone' dataKey='online' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
        <LineChart.Line type='monotone' dataKey='retail' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
        <LineChart.Line type='monotone' dataKey='direct' stroke='var(--color-chart-3)' strokeWidth={2} dot={false} />
        <LineChart.Tooltip content={<LineChart.TooltipContent />} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageLineChartMultiColorsCode() {
  // 0. Данные
  const code = `<LineChart.Line dataKey='online' stroke='var(--color-chart-1)' />
<LineChart.Line dataKey='retail' stroke='var(--color-chart-2)' />
<LineChart.Line dataKey='direct' stroke='var(--color-chart-3)' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
