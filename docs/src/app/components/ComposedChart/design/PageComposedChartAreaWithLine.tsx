'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
import { PageComposedChartDataConstants } from '@/app/components/ComposedChart/constants/PageComposedChartData.constant';

export default function PageComposedChartAreaWithLine() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='area-with-line' className='scroll-mt-14'>
        Area with line
      </Typography>

      <Demo>
        <PageComposedChartAreaWithLinePreview />
        <PageComposedChartAreaWithLineCode />
      </Demo>
    </Section>
  );
}

function PageComposedChartAreaWithLinePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ComposedChart data={PageComposedChartDataConstants} className='h-full w-full'>
        <ComposedChart.Grid vertical={false} />
        <ComposedChart.XAxis dataKey='month' />
        <ComposedChart.YAxis width={30} />
        <ComposedChart.Area type='monotone' dataKey='forecast' fill='var(--color-chart-1)' fillOpacity={0.2} stroke='var(--color-chart-1)' />
        <ComposedChart.Line type='monotone' dataKey='revenue' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
        <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
      </ComposedChart>
    </Demo.Preview>
  );
}

function PageComposedChartAreaWithLineCode() {
  // 0. Данные
  const code = `<ComposedChart.Area dataKey='forecast' fillOpacity={0.2} />
<ComposedChart.Line dataKey='revenue' strokeWidth={2} />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
