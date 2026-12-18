'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadarChart } from '@mosuk/ui/components/RadarChart';
import { PageRadarChartDataConstants } from '@/app/components/RadarChart/constants/PageRadarChartData.constant';

type PageRadarChartMainProps = {
  code: string;
};

export default function PageRadarChartMain(props: PageRadarChartMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        RadarChart
      </Typography>

      <Demo>
        <PageRadarChartMainPreview />
        <PageRadarChartMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageRadarChartMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadarChart data={PageRadarChartDataConstants} className='h-full w-full'>
        <RadarChart.Grid />
        <RadarChart.AngleAxis dataKey='category' />
        <RadarChart.Radar dataKey='a' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.3} />
        <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
      </RadarChart>
    </Demo.Preview>
  );
}

function PageRadarChartMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
