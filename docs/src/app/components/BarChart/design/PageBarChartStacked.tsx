'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';

export default function PageBarChartStacked() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='stacked' className='scroll-mt-14'>
        Stacked
      </Typography>

      <Demo>
        <PageBarChartStackedPreview />
        <PageBarChartStackedCode />
      </Demo>
    </Section>
  );
}

function PageBarChartStackedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageBarChartDataConstants} className='h-full w-full'>
        <BarChart.Grid vertical={false} />
        <BarChart.XAxis dataKey='quarter' />
        <BarChart.YAxis width={30} tickFormatter={(v) => `$${v / 1000}k`} />
        <BarChart.Bar dataKey='starter' name='Starter' stackId='plan' fill='var(--color-chart-3)' />
        <BarChart.Bar dataKey='pro' name='Pro' stackId='plan' fill='var(--color-chart-2)' />
        <BarChart.Bar dataKey='enterprise' name='Enterprise' stackId='plan' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartStackedCode() {
  // 0. Данные
  const code = `<BarChart data={PageBarChartDataConstants}>
  <BarChart.Bar dataKey='starter' stackId='plan' fill='var(--color-chart-3)' />
  <BarChart.Bar dataKey='pro' stackId='plan' fill='var(--color-chart-2)' />
  <BarChart.Bar dataKey='enterprise' stackId='plan' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
</BarChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
