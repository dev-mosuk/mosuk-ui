'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';

type PageBarChartMainProps = {
  code: string;
};

export default function PageBarChartMain(props: PageBarChartMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        BarChart
      </Typography>

      <Demo>
        <PageBarChartMainPreview />
        <PageBarChartMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageBarChartMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageBarChartDataConstants} className='h-full w-full'>
        <BarChart.Grid vertical={false} />
        <BarChart.XAxis dataKey='month' />
        <BarChart.YAxis width={30} />
        <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[6, 6, 0, 0]} />
        <BarChart.Tooltip content={<BarChart.TooltipContent />} />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
