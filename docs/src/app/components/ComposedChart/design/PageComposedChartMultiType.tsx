'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
import { PageComposedChartDataConstants } from '@/app/components/ComposedChart/constants/PageComposedChartData.constant';

export default function PageComposedChartMultiType() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='multi-type' className='scroll-mt-14'>
        Multi type
      </Typography>

      <Demo>
        <PageComposedChartMultiTypePreview />
        <PageComposedChartMultiTypeCode />
      </Demo>
    </Section>
  );
}

function PageComposedChartMultiTypePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ComposedChart data={PageComposedChartDataConstants} className='h-full w-full'>
        <ComposedChart.Grid vertical={false} />
        <ComposedChart.XAxis dataKey='month' />
        <ComposedChart.YAxis width={30} />
        <ComposedChart.Area type='monotone' dataKey='forecast' fill='var(--color-chart-1)' fillOpacity={0.15} stroke='var(--color-chart-1)' />
        <ComposedChart.Bar dataKey='revenue' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <ComposedChart.Line type='monotone' dataKey='target' stroke='var(--color-chart-3)' strokeWidth={2} strokeDasharray='5 5' dot={false} />
        <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
      </ComposedChart>
    </Demo.Preview>
  );
}

function PageComposedChartMultiTypeCode() {
  // 0. Данные
  const code = `<ComposedChart.Area dataKey='forecast' fillOpacity={0.15} />
<ComposedChart.Bar dataKey='revenue' />
<ComposedChart.Line dataKey='target' strokeDasharray='5 5' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
