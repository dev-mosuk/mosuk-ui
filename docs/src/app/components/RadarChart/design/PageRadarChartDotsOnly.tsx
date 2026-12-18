'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadarChart } from '@mosuk/ui/components/RadarChart';
import { PageRadarChartDataConstants } from '@/app/components/RadarChart/constants/PageRadarChartData.constant';

export default function PageRadarChartDotsOnly() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='dots-only' className='scroll-mt-14'>
        Dots only
      </Typography>

      <Demo>
        <PageRadarChartDotsOnlyPreview />
        <PageRadarChartDotsOnlyCode />
      </Demo>
    </Section>
  );
}

function PageRadarChartDotsOnlyPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadarChart data={PageRadarChartDataConstants} className='h-full w-full'>
        <RadarChart.Grid />
        <RadarChart.AngleAxis dataKey='category' />
        <RadarChart.Radar dataKey='a' stroke='var(--color-chart-2)' fill='none' dot />
        <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
      </RadarChart>
    </Demo.Preview>
  );
}

function PageRadarChartDotsOnlyCode() {
  // 0. Данные
  const code = `<RadarChart.Radar dataKey='a' fill='none' dot />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
