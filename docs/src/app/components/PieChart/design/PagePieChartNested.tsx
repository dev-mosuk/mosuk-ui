'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { PieChart } from '@mosuk/ui/components/PieChart';
import { PagePieChartDataConstants } from '@/app/components/PieChart/constants/PagePieChartData.constant';

export default function PagePieChartNested() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='nested' className='scroll-mt-14'>
        Nested
      </Typography>

      <Demo>
        <PagePieChartNestedPreview />
        <PagePieChartNestedCode />
      </Demo>
    </Section>
  );
}

function PagePieChartNestedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <PieChart className='h-full w-full'>
        <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' outerRadius='50%' paddingAngle={2}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
        </PieChart.Pie>
        <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' innerRadius='60%' outerRadius='80%' paddingAngle={2}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
        </PieChart.Pie>
        <PieChart.Tooltip content={<PieChart.TooltipContent />} />
      </PieChart>
    </Demo.Preview>
  );
}

function PagePieChartNestedCode() {
  // 0. Данные
  const code = `<PieChart.Pie data={PagePieChartDataConstants} outerRadius='50%' />
<PieChart.Pie data={PagePieChartDataConstants} innerRadius='60%' outerRadius='80%' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
