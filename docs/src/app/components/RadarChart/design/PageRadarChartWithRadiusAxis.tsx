'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadarChart } from '@mosuk/ui/components/RadarChart';
import { PageRadarChartDataConstants } from '@/app/components/RadarChart/constants/PageRadarChartData.constant';

export default function PageRadarChartWithRadiusAxis() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='with-radius-axis' className='scroll-mt-14'>
        With radius axis
      </Typography>

      <Demo>
        <PageRadarChartWithRadiusAxisPreview />
        <PageRadarChartWithRadiusAxisCode />
      </Demo>
    </Section>
  );
}

function PageRadarChartWithRadiusAxisPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadarChart data={PageRadarChartDataConstants} className='h-full w-full'>
        <RadarChart.Grid />
        <RadarChart.AngleAxis dataKey='category' />
        <RadarChart.RadiusAxis />
        <RadarChart.Radar dataKey='a' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
        <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
      </RadarChart>
    </Demo.Preview>
  );
}

function PageRadarChartWithRadiusAxisCode() {
  // 0. Данные
  const code = `<RadarChart.RadiusAxis />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
