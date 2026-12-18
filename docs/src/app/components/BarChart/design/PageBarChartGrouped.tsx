'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageBarChartGrouped() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='grouped' className='scroll-mt-14'>
        Grouped
      </Typography>

      <Demo>
        <PageBarChartGroupedPreview />
        <PageBarChartGroupedCode />
      </Demo>
    </Section>
  );
}

function PageBarChartGroupedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ChartLegend>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
          <ChartLegend.Label>Online</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart2} />
          <ChartLegend.Label>Retail</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart3} />
          <ChartLegend.Label>Direct</ChartLegend.Label>
        </ChartLegend.Item>
      </ChartLegend>
      <BarChart data={PageBarChartDataConstants} className='h-56 w-full'>
        <BarChart.Grid vertical={false} />
        <BarChart.XAxis dataKey='month' />
        <BarChart.YAxis width={30} tickFormatter={(v) => `$${v / 1000}k`} />
        <BarChart.Bar dataKey='online' name='Online' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
        <BarChart.Bar dataKey='retail' name='Retail' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <BarChart.Bar dataKey='direct' name='Direct' fill='var(--color-chart-3)' radius={[4, 4, 0, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartGroupedCode() {
  // 0. Данные
  const code = `
<BarChart data={PageBarChartDataConstants}>
  <BarChart.Grid vertical={false} />
  <BarChart.XAxis dataKey='month' />
  <BarChart.YAxis width={30} tickFormatter={(v) => \`$\${v / 1000}k\`} />
  <BarChart.Bar dataKey='online' name='Online' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
  <BarChart.Bar dataKey='retail' name='Retail' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
  <BarChart.Bar dataKey='direct' name='Direct' fill='var(--color-chart-3)' radius={[4, 4, 0, 0]} />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
