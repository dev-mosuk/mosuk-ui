'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadialChart } from '@mosuk/ui/components/RadialChart';
import { PageRadialChartDataConstants } from '@/app/components/RadialChart/constants/PageRadialChartData.constant';

export default function PageRadialChartGauge() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='gauge' className='scroll-mt-14'>
        Gauge
      </Typography>

      <Demo>
        <PageRadialChartGaugePreview />
        <PageRadialChartGaugeCode />
      </Demo>
    </Section>
  );
}

function PageRadialChartGaugePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadialChart data={PageRadialChartDataConstants} innerRadius='70%' outerRadius='100%' startAngle={180} endAngle={0} barSize={16} className='h-full w-full'>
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

function PageRadialChartGaugeCode() {
  // 0. Данные
  const code = `<RadialChart startAngle={180} endAngle={0} innerRadius='70%' outerRadius='100%' barSize={16} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
