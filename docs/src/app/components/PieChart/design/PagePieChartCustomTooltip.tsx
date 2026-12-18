'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { PieChart } from '@mosuk/ui/components/PieChart';
import { PagePieChartDataConstants } from '@/app/components/PieChart/constants/PagePieChartData.constant';

export default function PagePieChartCustomTooltip() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='custom-tooltip' className='scroll-mt-14'>
        Custom tooltip
      </Typography>

      <Demo>
        <PagePieChartCustomTooltipPreview />
        <PagePieChartCustomTooltipCode />
      </Demo>
    </Section>
  );
}

function PagePieChartCustomTooltipPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <PieChart className='h-full w-full'>
        <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' paddingAngle={2}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
        </PieChart.Pie>
        <PieChart.Tooltip content={<PieChart.TooltipContent indicator='line' />} />
      </PieChart>
    </Demo.Preview>
  );
}

function PagePieChartCustomTooltipCode() {
  // 0. Данные
  const code = `<PieChart.Tooltip content={<PieChart.TooltipContent indicator='line' />} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
