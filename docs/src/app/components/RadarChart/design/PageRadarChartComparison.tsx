'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadarChart } from '@mosuk/ui/components/RadarChart';
import { PageRadarChartDataConstants } from '@/app/components/RadarChart/constants/PageRadarChartData.constant';

export default function PageRadarChartComparison() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='comparison' className='scroll-mt-14'>
        Comparison
      </Typography>

      <Demo>
        <PageRadarChartComparisonPreview />
        <PageRadarChartComparisonCode />
      </Demo>
    </Section>
  );
}

function PageRadarChartComparisonPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadarChart data={PageRadarChartDataConstants} className='h-full w-full'>
        <RadarChart.Grid />
        <RadarChart.AngleAxis dataKey='category' />
        <RadarChart.Radar dataKey='a' name='This week' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.15} />
        <RadarChart.Radar dataKey='b' name='Last week' stroke='var(--color-chart-3)' fill='var(--color-chart-3)' fillOpacity={0.15} />
        <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
      </RadarChart>
    </Demo.Preview>
  );
}

function PageRadarChartComparisonCode() {
  // 0. Данные
  const code = `<RadarChart.Radar dataKey='a' name='This week' />
<RadarChart.Radar dataKey='b' name='Last week' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
