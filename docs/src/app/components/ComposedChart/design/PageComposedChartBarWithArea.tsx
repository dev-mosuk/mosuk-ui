'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
import { PageComposedChartDataConstants } from '@/app/components/ComposedChart/constants/PageComposedChartData.constant';

export default function PageComposedChartBarWithArea() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='bar-with-area' className='scroll-mt-14'>
        Bar with area
      </Typography>

      <Demo>
        <PageComposedChartBarWithAreaPreview />
        <PageComposedChartBarWithAreaCode />
      </Demo>
    </Section>
  );
}

function PageComposedChartBarWithAreaPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <ComposedChart data={PageComposedChartDataConstants} className='h-full w-full'>
        <ComposedChart.Grid vertical={false} />
        <ComposedChart.XAxis dataKey='month' />
        <ComposedChart.YAxis width={30} />
        <ComposedChart.Area type='monotone' dataKey='forecast' fill='var(--color-chart-3)' fillOpacity={0.2} stroke='none' />
        <ComposedChart.Bar dataKey='revenue' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
      </ComposedChart>
    </Demo.Preview>
  );
}

function PageComposedChartBarWithAreaCode() {
  // 0. Данные
  const code = `<ComposedChart.Area dataKey='forecast' stroke='none' fillOpacity={0.2} />
<ComposedChart.Bar dataKey='revenue' />`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
