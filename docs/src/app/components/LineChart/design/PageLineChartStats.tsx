'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageLineChartDataConstants } from '@/app/components/LineChart/constants/PageLineChartData.constant';

export default function PageLineChartStats() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='stats' className='scroll-mt-14'>
        Stats
      </Typography>

      <Demo>
        <PageLineChartStatsPreview />
        <PageLineChartStatsCode />
      </Demo>
    </Section>
  );
}

function PageLineChartStatsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-36', 'p-4')}
    >
      <LineChart data={PageLineChartDataConstants} className='h-full w-full'>
        <LineChart.XAxis dataKey='month' isHidden />
        <LineChart.YAxis isHidden />
        <LineChart.Line type='monotone' dataKey='mobile' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
        <LineChart.Line type='monotone' dataKey='desktop' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
        <LineChart.Tooltip content={<LineChart.TooltipContent />} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageLineChartStatsCode() {
  // 0. Данные
  const code = `<LineChart data={PageLineChartDataConstants}>
  <LineChart.XAxis dataKey='month' isHidden />
  <LineChart.YAxis isHidden />
  <LineChart.Line dataKey='mobile' stroke='var(--color-chart-1)' />
  <LineChart.Line dataKey='desktop' stroke='var(--color-chart-2)' />
</LineChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
