'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { PieChart } from '@mosuk/ui/components/PieChart';
import { PagePieChartDataConstants } from '@/app/components/PieChart/constants/PagePieChartData.constant';

export default function PagePieChartDonutWithLabel() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='donut-with-label' className='scroll-mt-14'>
        Donut with label
      </Typography>

      <Demo>
        <PagePieChartDonutWithLabelPreview />
        <PagePieChartDonutWithLabelCode />
      </Demo>
    </Section>
  );
}

function PagePieChartDonutWithLabelPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <PieChart className='h-full w-full'>
        <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' innerRadius='58%' outerRadius='80%' paddingAngle={3}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
          <PieChart.Label value='1k' position='center' />
        </PieChart.Pie>
        <PieChart.Tooltip content={<PieChart.TooltipContent />} />
      </PieChart>
    </Demo.Preview>
  );
}

function PagePieChartDonutWithLabelCode() {
  // 0. Данные
  const code = `<PieChart.Label value='1k' position='center' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
