'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadialChart } from '@mosuk/ui/components/RadialChart';
import { PageRadialChartDataConstants } from '@/app/components/RadialChart/constants/PageRadialChartData.constant';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageRadialChartWithLegend() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='with-legend' className='scroll-mt-14'>
        With legend
      </Typography>

      <Demo>
        <PageRadialChartWithLegendPreview />
        <PageRadialChartWithLegendCode />
      </Demo>
    </Section>
  );
}

function PageRadialChartWithLegendPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadialChart data={PageRadialChartDataConstants} className='h-64 w-full'>
        <RadialChart.Bar dataKey='value' background>
                {PageRadialChartDataConstants.map((entry, index) => (
                  <RadialChart.Cell key={index} fill={entry.fill} />
                ))}
        </RadialChart.Bar>
        <RadialChart.Tooltip content={<RadialChart.TooltipContent />} />
      </RadialChart>
      <ChartLegend className='justify-center'>
        {PageRadialChartDataConstants.map((item, index) => (
          <ChartLegend.Item key={index}>
            <ChartLegend.Indicator
              tone={
                [
                  ChartLegend.ENUMS.Tone.Chart1,
                  ChartLegend.ENUMS.Tone.Chart2,
                  ChartLegend.ENUMS.Tone.Chart3,
                ][index]
              }
            />
            <ChartLegend.Label>{item.name}</ChartLegend.Label>
          </ChartLegend.Item>
        ))}
      </ChartLegend>
    </Demo.Preview>
  );
}

function PageRadialChartWithLegendCode() {
  // 0. Данные
  const code = `<ChartLegend className='justify-center'>...</ChartLegend>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
