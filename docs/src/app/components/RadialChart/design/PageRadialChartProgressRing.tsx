'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadialChart } from '@mosuk/ui/components/RadialChart';
import { PageRadialChartDataConstants } from '@/app/components/RadialChart/constants/PageRadialChartData.constant';

export default function PageRadialChartProgressRing() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='progress-ring' className='scroll-mt-14'>
        Progress ring
      </Typography>

      <Demo>
        <PageRadialChartProgressRingPreview />
        <PageRadialChartProgressRingCode />
      </Demo>
    </Section>
  );
}

function PageRadialChartProgressRingPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadialChart data={PageRadialChartDataConstants} innerRadius='72%' outerRadius='90%' barSize={14} className='h-full w-full'>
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

function PageRadialChartProgressRingCode() {
  // 0. Данные
  const code = `<RadialChart innerRadius='72%' outerRadius='90%' barSize={14} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
