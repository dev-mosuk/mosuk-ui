'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { AreaChart } from '@mosuk/ui/components/AreaChart';
import { PageAreaChartDataConstants } from '@/app/components/AreaChart/constants/PageAreaChartData.constant';

export default function PageAreaChartKpi() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='kpi' className='scroll-mt-14'>
        KPI
      </Typography>

      <Demo>
        <PageAreaChartKpiPreview />
        <PageAreaChartKpiCode />
      </Demo>
    </Section>
  );
}

function PageAreaChartKpiPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-56', 'p-4')}
    >
      <div className={classNames('flex items-baseline gap-2')}>
        <Typography type='h4'>12.4k</Typography>
        <Typography variant='tertiary' type='p3' className='text-emerald-600'>
          +8.2%
        </Typography>
      </div>
      <AreaChart data={PageAreaChartDataConstants} margin={{ top: 4, right: 0, bottom: 0, left: 0 }} className='h-32 w-full'>
        <AreaChart.Area type='monotone' dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
        <AreaChart.Tooltip content={<AreaChart.TooltipContent isHeaderHidden />} />
      </AreaChart>
    </Demo.Preview>
  );
}

function PageAreaChartKpiCode() {
  // 0. Данные
  const code = `<AreaChart data={PageAreaChartDataConstants} className='h-32' margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
  <AreaChart.Area type='monotone' dataKey='value' fill='var(--color-chart-2)' fillOpacity={0.25} />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent isHeaderHidden />} />
</AreaChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
