'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadialChart } from '@mosuk/ui/components/RadialChart';
import { PageRadialChartDataConstants } from '@/app/components/RadialChart/constants/PageRadialChartData.constant';

export default function PageRadialChartGaugeGrid() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='gauge-grid' className='scroll-mt-14'>
        Gauge grid
      </Typography>

      <Demo>
        <PageRadialChartGaugeGridPreview />
        <PageRadialChartGaugeGridCode />
      </Demo>
    </Section>
  );
}

function PageRadialChartGaugeGridPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadialChart data={PageRadialChartDataConstants} innerRadius='60%' outerRadius='100%' startAngle={210} endAngle={-30} barSize={18} className='h-full w-full'>
        <RadialChart.AngleAxis type='number' domain={[0, 100]} tickCount={6} />
        <RadialChart.Bar dataKey='value' background>
                {PageRadialChartDataConstants.map((entry, index) => (
                  <RadialChart.Cell key={index} fill={entry.fill} />
                ))}
        </RadialChart.Bar>
        <RadialChart.Tooltip content={<RadialChart.TooltipContent />} />
      </RadialChart>
    </Demo.Preview>
  );
}

function PageRadialChartGaugeGridCode() {
  // 0. Данные
  const code = `<RadialChart.AngleAxis type='number' domain={[0, 100]} tickCount={6} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
