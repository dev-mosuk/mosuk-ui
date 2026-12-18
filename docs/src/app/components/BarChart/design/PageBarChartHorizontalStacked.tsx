'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageBarChartHorizontalStacked() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='horizontal-stacked' className='scroll-mt-14'>
        Horizontal stacked
      </Typography>

      <Demo>
        <PageBarChartHorizontalStackedPreview />
        <PageBarChartHorizontalStackedCode />
      </Demo>
    </Section>
  );
}

function PageBarChartHorizontalStackedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageBarChartDataConstants} layout='vertical' className='h-56 w-full'>
        <BarChart.XAxis type='number' isHidden />
        <BarChart.YAxis type='category' dataKey='day' width={36} />
        <BarChart.Bar dataKey='low' name='Low' stackId='e' fill='var(--color-chart-3)' />
        <BarChart.Bar dataKey='medium' name='Medium' stackId='e' fill='var(--color-chart-2)' />
        <BarChart.Bar dataKey='high' name='High' stackId='e' fill='var(--color-chart-1)' radius={[0, 4, 4, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent />} />
      </BarChart>
      <ChartLegend className='justify-center'>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart3} />
          <ChartLegend.Label>Low</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart2} />
          <ChartLegend.Label>Medium</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
          <ChartLegend.Label>High</ChartLegend.Label>
        </ChartLegend.Item>
      </ChartLegend>
    </Demo.Preview>
  );
}

function PageBarChartHorizontalStackedCode() {
  // 0. Данные
  const code = `<BarChart data={PageBarChartDataConstants} layout='vertical'>
  <BarChart.XAxis type='number' isHidden />
  <BarChart.YAxis type='category' dataKey='day' width={36} />
  <BarChart.Bar dataKey='low' stackId='e' fill='var(--color-chart-3)' />
  <BarChart.Bar dataKey='medium' stackId='e' fill='var(--color-chart-2)' />
  <BarChart.Bar dataKey='high' stackId='e' fill='var(--color-chart-1)' radius={[0, 4, 4, 0]} />
</BarChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
