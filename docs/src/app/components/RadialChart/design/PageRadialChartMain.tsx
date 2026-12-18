'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { RadialChart } from '@mosuk/ui/components/RadialChart';
import { PageRadialChartDataConstants } from '@/app/components/RadialChart/constants/PageRadialChartData.constant';

type PageRadialChartMainProps = {
  code: string;
};

export default function PageRadialChartMain(props: PageRadialChartMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        RadialChart
      </Typography>

      <Demo>
        <PageRadialChartMainPreview />
        <PageRadialChartMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageRadialChartMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-72', 'p-4')}
    >
      <RadialChart data={PageRadialChartDataConstants} className='h-full w-full'>
        <RadialChart.Bar dataKey='value' background>
                {PageRadialChartDataConstants.map((entry, index) => (
                  <RadialChart.Cell key={index} fill={entry.fill} />
                ))}
        </RadialChart.Bar>
        <RadialChart.Tooltip content={<RadialChart.TooltipContent />} />
      </RadialChart>
    </Demo.Preview>
  );
}

function PageRadialChartMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
