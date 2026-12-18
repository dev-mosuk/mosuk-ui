'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LineChart } from '@mosuk/ui/components/LineChart';
import { PageLineChartDataConstants } from '@/app/components/LineChart/constants/PageLineChartData.constant';

export default function PageLineChartSparkline() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='sparkline' className='scroll-mt-14'>
        Sparkline
      </Typography>

      <Demo>
        <PageLineChartSparklinePreview />
        <PageLineChartSparklineCode />
      </Demo>
    </Section>
  );
}

function PageLineChartSparklinePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-20', 'p-4')}
    >
      <LineChart data={PageLineChartDataConstants} margin={{ top: 4, right: 4, bottom: 4, left: 4 }} className='h-full w-full'>
        <LineChart.Line type='monotone' dataKey='value' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
      </LineChart>
    </Demo.Preview>
  );
}

function PageLineChartSparklineCode() {
  // 0. Данные
  const code = `<LineChart data={PageLineChartDataConstants} className='h-20' margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
  <LineChart.Line dataKey='value' dot={false} />
</LineChart>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
