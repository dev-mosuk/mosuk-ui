'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';

export default function PageBarChartComparison() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='comparison' className='scroll-mt-14'>
        Comparison
      </Typography>

      <Demo>
        <PageBarChartComparisonPreview />
        <PageBarChartComparisonCode />
      </Demo>
    </Section>
  );
}

function PageBarChartComparisonPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageBarChartDataConstants} className='h-full w-full'>
        <BarChart.Grid vertical={false} />
        <BarChart.XAxis dataKey='day' />
        <BarChart.YAxis width={30} />
        <BarChart.Bar dataKey='thisWeek' name='This week' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
        <BarChart.Bar dataKey='lastWeek' name='Last week' fill='var(--color-chart-3)' radius={[4, 4, 0, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartComparisonCode() {
  // 0. Данные
  const code = `<BarChart data={PageBarChartDataConstants}>
  <BarChart.Bar dataKey='thisWeek' name='This week' fill='var(--color-chart-1)' />
  <BarChart.Bar dataKey='lastWeek' name='Last week' fill='var(--color-chart-3)' />
</BarChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
