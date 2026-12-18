'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { AreaChart } from '@mosuk/ui/components/AreaChart';
import { PageAreaChartDataConstants } from '@/app/components/AreaChart/constants/PageAreaChartData.constant';

type PageAreaChartMainProps = {
  code: string;
};

export default function PageAreaChartMain(props: PageAreaChartMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        AreaChart
      </Typography>

      <Demo>
        <PageAreaChartMainPreview />
        <PageAreaChartMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageAreaChartMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <AreaChart data={PageAreaChartDataConstants} className='h-full w-full'>
        <AreaChart.Grid vertical={false} />
        <AreaChart.XAxis dataKey='month' />
        <AreaChart.YAxis width={30} />
        <AreaChart.Area type='monotone' dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
        <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
      </AreaChart>
    </Demo.Preview>
  );
}

function PageAreaChartMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
