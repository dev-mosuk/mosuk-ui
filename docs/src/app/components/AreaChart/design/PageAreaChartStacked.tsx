'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { AreaChart } from '@mosuk/ui/components/AreaChart';
import { PageAreaChartDataConstants } from '@/app/components/AreaChart/constants/PageAreaChartData.constant';

export default function PageAreaChartStacked() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='stacked' className='scroll-mt-14'>
        Stacked
      </Typography>

      <Demo>
        <PageAreaChartStackedPreview />
        <PageAreaChartStackedCode />
      </Demo>
    </Section>
  );
}

function PageAreaChartStackedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <AreaChart data={PageAreaChartDataConstants} className='h-full w-full'>
        <AreaChart.Grid vertical={false} />
        <AreaChart.XAxis dataKey='month' />
        <AreaChart.YAxis width={30} />
        <AreaChart.Area type='monotone' dataKey='mobile' stackId='1' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.5} />
        <AreaChart.Area type='monotone' dataKey='desktop' stackId='1' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.5} />
        <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
      </AreaChart>
    </Demo.Preview>
  );
}

function PageAreaChartStackedCode() {
  // 0. Данные
  const code = `<AreaChart.Area dataKey='mobile' stackId='1' fill='var(--color-chart-1)' fillOpacity={0.5} />
<AreaChart.Area dataKey='desktop' stackId='1' fill='var(--color-chart-2)' fillOpacity={0.5} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
