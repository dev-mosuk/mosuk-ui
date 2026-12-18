'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';

export default function PageBarChartKpi() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='kpi' className='scroll-mt-14'>
        KPI
      </Typography>

      <Demo>
        <PageBarChartKpiPreview />
        <PageBarChartKpiCode />
      </Demo>
    </Section>
  );
}

function PageBarChartKpiPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-56', 'p-4')}
    >
      <div className={classNames('flex items-baseline gap-2')}>
        <Typography type='h4'>278</Typography>
        <Typography variant='tertiary' type='p3'>
          3.3% last 30d
        </Typography>
      </div>
      <BarChart data={PageBarChartDataConstants} className='h-40 w-full'>
        <BarChart.XAxis dataKey='month' />
        <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[999, 999, 999, 999]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent isHeaderHidden />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartKpiCode() {
  // 0. Данные
  const code = `<BarChart data={PageBarChartDataConstants} className='h-40'>
  <BarChart.XAxis dataKey='month' />
  <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[999, 999, 999, 999]} />
  <BarChart.Tooltip content={<BarChart.TooltipContent isHeaderHidden />} />
</BarChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
