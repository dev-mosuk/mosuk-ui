'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';

export default function PageBarChartHorizontal() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='horizontal' className='scroll-mt-14'>
        Horizontal
      </Typography>

      <Demo>
        <PageBarChartHorizontalPreview />
        <PageBarChartHorizontalCode />
      </Demo>
    </Section>
  );
}

function PageBarChartHorizontalPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageBarChartDataConstants} layout='vertical' className='h-full w-full'>
        <BarChart.XAxis type='number' />
        <BarChart.YAxis type='category' dataKey='name' width={72} />
        <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[0, 999, 999, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartHorizontalCode() {
  // 0. Данные
  const code = `<BarChart data={PageBarChartDataConstants} layout='vertical'>
  <BarChart.XAxis type='number' />
  <BarChart.YAxis type='category' dataKey='name' width={72} />
  <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[0, 999, 999, 0]} />
</BarChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
