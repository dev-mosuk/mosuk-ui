'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageLineChartDataConstants } from '@/app/components/LineChart/constants/PageLineChartData.constant';

export default function PageLineChartKpi() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='kpi' className='scroll-mt-14'>
        KPI
      </Typography>

      <Demo>
        <PageLineChartKpiPreview />
        <PageLineChartKpiCode />
      </Demo>
    </Section>
  );
}

function PageLineChartKpiPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-56', 'p-4')}
    >
      <Typography type='h4'>9.8k</Typography>
      <LineChart data={PageLineChartDataConstants} margin={{ top: 4, right: 0, bottom: 0, left: 0 }} className='h-28 w-full'>
        <LineChart.Line type='monotone' dataKey='value' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
        <LineChart.Tooltip content={<LineChart.TooltipContent isHeaderHidden />} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageLineChartKpiCode() {
  // 0. Данные
  const code = `<LineChart data={PageLineChartDataConstants} className='h-28'>
  <LineChart.Line dataKey='value' dot={false} />
  <LineChart.Tooltip content={<LineChart.TooltipContent isHeaderHidden />} />
</LineChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
