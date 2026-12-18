'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { PieChart } from '@mosuk/ui/components/PieChart';
import { PagePieChartDataConstants } from '@/app/components/PieChart/constants/PagePieChartData.constant';

export default function PagePieChartDonutWithContent() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='donut-with-content' className='scroll-mt-14'>
        Donut with content
      </Typography>

      <Demo>
        <PagePieChartDonutWithContentPreview />
        <PagePieChartDonutWithContentCode />
      </Demo>
    </Section>
  );
}

function PagePieChartDonutWithContentPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <div className={classNames('relative h-full w-full')}>
        <PieChart className='h-full w-full'>
          <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' innerRadius='62%' outerRadius='82%' paddingAngle={3}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
          </PieChart.Pie>
          <PieChart.Tooltip content={<PieChart.TooltipContent />} />
        </PieChart>
        <div className={classNames('pointer-events-none absolute inset-0 flex flex-col items-center justify-center')}>
          <Typography type='h4'>1,000</Typography>
          <Typography variant='tertiary' type='p3'>
            Total
          </Typography>
        </div>
      </div>
    </Demo.Preview>
  );
}

function PagePieChartDonutWithContentCode() {
  // 0. Данные
  const code = `<div className='relative h-72'>
  <PieChart>...</PieChart>
  <div className='absolute inset-0 flex flex-col items-center justify-center'>...</div>
</div>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
