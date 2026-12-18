'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageLineChartDataConstants } from '@/app/components/LineChart/constants/PageLineChartData.constant';

export default function PageLineChartWithDots() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='with-dots' className='scroll-mt-14'>
        With dots
      </Typography>

      <Demo>
        <PageLineChartWithDotsPreview />
        <PageLineChartWithDotsCode />
      </Demo>
    </Section>
  );
}

function PageLineChartWithDotsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <LineChart data={PageLineChartDataConstants} className='h-full w-full'>
        <LineChart.Grid vertical={false} />
        <LineChart.XAxis dataKey='month' />
        <LineChart.YAxis width={30} />
        <LineChart.Line type='monotone' dataKey='value' stroke='var(--color-chart-2)' strokeWidth={2} />
        <LineChart.Tooltip content={<LineChart.TooltipContent />} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageLineChartWithDotsCode() {
  // 0. Данные
  const code = `<LineChart.Line type='monotone' dataKey='value' strokeWidth={2} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
