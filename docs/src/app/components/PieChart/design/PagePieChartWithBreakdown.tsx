'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { PieChart } from '@mosuk/ui/components/PieChart';
import { PagePieChartDataConstants } from '@/app/components/PieChart/constants/PagePieChartData.constant';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PagePieChartWithBreakdown() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='with-breakdown' className='scroll-mt-14'>
        With breakdown
      </Typography>

      <Demo>
        <PagePieChartWithBreakdownPreview />
        <PagePieChartWithBreakdownCode />
      </Demo>
    </Section>
  );
}

function PagePieChartWithBreakdownPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <PieChart className='h-56 w-full'>
        <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' innerRadius='55%' outerRadius='80%' paddingAngle={3}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
        </PieChart.Pie>
        <PieChart.Tooltip content={<PieChart.TooltipContent />} />
      </PieChart>
      <ChartLegend className='justify-center'>
        {PagePieChartDataConstants.map((item, index) => (
          <ChartLegend.Item key={index}>
            <ChartLegend.Indicator
              tone={
                [
                  ChartLegend.ENUMS.Tone.Chart1,
                  ChartLegend.ENUMS.Tone.Chart2,
                  ChartLegend.ENUMS.Tone.Chart3,
                  ChartLegend.ENUMS.Tone.Chart4,
                ][index]
              }
            />
            <ChartLegend.Label>
              {item.name} · {item.value}
            </ChartLegend.Label>
          </ChartLegend.Item>
        ))}
      </ChartLegend>
    </Demo.Preview>
  );
}

function PagePieChartWithBreakdownCode() {
  // 0. Данные
  const code = `<ChartLegend className='justify-center'>
  {PagePieChartDataConstants.map((item, index) => (
    <ChartLegend.Item key={index}>...</ChartLegend.Item>
  ))}
</ChartLegend>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
