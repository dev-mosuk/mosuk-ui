'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageLineChartDataConstants } from '@/app/components/LineChart/constants/PageLineChartData.constant';

export default function PageLineChartDashed() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='dashed' className='scroll-mt-14'>
        Dashed
      </Typography>

      <Demo>
        <PageLineChartDashedPreview />
        <PageLineChartDashedCode />
      </Demo>
    </Section>
  );
}

function PageLineChartDashedPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <LineChart data={PageLineChartDataConstants} className='h-full w-full'>
        <LineChart.Grid vertical={false} />
        <LineChart.XAxis dataKey='day' />
        <LineChart.YAxis width={30} />
        <LineChart.Line type='monotone' dataKey='thisWeek' name='This week' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
        <LineChart.Line type='monotone' dataKey='lastWeek' name='Last week' stroke='var(--color-chart-3)' strokeWidth={2} strokeDasharray='6 4' dot={false} />
        <LineChart.Tooltip content={<LineChart.TooltipContent />} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageLineChartDashedCode() {
  // 0. Данные
  const code = `<LineChart.Line dataKey='lastWeek' strokeDasharray='6 4' dot={false} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
