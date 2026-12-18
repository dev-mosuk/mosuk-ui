'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { AreaChart } from '@mosuk/ui/components/AreaChart';
import { PageAreaChartDataConstants } from '@/app/components/AreaChart/constants/PageAreaChartData.constant';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageAreaChartMultiArea() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='multi-area' className='scroll-mt-14'>
        Multi area
      </Typography>

      <Demo>
        <PageAreaChartMultiAreaPreview />
        <PageAreaChartMultiAreaCode />
      </Demo>
    </Section>
  );
}

function PageAreaChartMultiAreaPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ChartLegend>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
          <ChartLegend.Label>Mobile</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart2} />
          <ChartLegend.Label>Desktop</ChartLegend.Label>
        </ChartLegend.Item>
      </ChartLegend>
      <AreaChart data={PageAreaChartDataConstants} className='h-56 w-full'>
        <AreaChart.Grid vertical={false} />
        <AreaChart.XAxis dataKey='month' />
        <AreaChart.YAxis width={30} />
        <AreaChart.Area type='monotone' dataKey='mobile' name='Mobile' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.25} />
        <AreaChart.Area type='monotone' dataKey='desktop' name='Desktop' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
        <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
      </AreaChart>
    </Demo.Preview>
  );
}

function PageAreaChartMultiAreaCode() {
  // 0. Данные
  const code = `<AreaChart data={PageAreaChartDataConstants}>
  <AreaChart.Area type='monotone' dataKey='mobile' name='Mobile' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.25} />
  <AreaChart.Area type='monotone' dataKey='desktop' name='Desktop' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
</AreaChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
