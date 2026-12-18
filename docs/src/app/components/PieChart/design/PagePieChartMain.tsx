'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { PieChart } from '@mosuk/ui/components/PieChart';
import { PagePieChartDataConstants } from '@/app/components/PieChart/constants/PagePieChartData.constant';

type PagePieChartMainProps = {
  code: string;
};

export default function PagePieChartMain(props: PagePieChartMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        PieChart
      </Typography>

      <Demo>
        <PagePieChartMainPreview />
        <PagePieChartMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PagePieChartMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <PieChart className='h-full w-full'>
        <PieChart.Pie data={PagePieChartDataConstants} dataKey='value' nameKey='name' paddingAngle={2}>
                {PagePieChartDataConstants.map((entry, index) => (
                  <PieChart.Cell key={index} fill={entry.fill} />
                ))}
        </PieChart.Pie>
        <PieChart.Tooltip content={<PieChart.TooltipContent />} />
      </PieChart>
    </Demo.Preview>
  );
}

function PagePieChartMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
