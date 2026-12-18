'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { AreaChart } from '@mosuk/ui/components/AreaChart';
import { PageAreaChartDataConstants } from '@/app/components/AreaChart/constants/PageAreaChartData.constant';

export default function PageAreaChartSparkline() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='sparkline' className='scroll-mt-14'>
        Sparkline
      </Typography>

      <Demo>
        <PageAreaChartSparklinePreview />
        <PageAreaChartSparklineCode />
      </Demo>
    </Section>
  );
}

function PageAreaChartSparklinePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-24', 'p-4')}
    >
      <AreaChart data={PageAreaChartDataConstants} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} className='h-full w-full'>
        <AreaChart.Area type='monotone' dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.3} />
      </AreaChart>
    </Demo.Preview>
  );
}

function PageAreaChartSparklineCode() {
  // 0. Данные
  const code = `<AreaChart data={PageAreaChartDataConstants} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} className='h-24'>
  <AreaChart.Area type='monotone' dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.3} />
</AreaChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
