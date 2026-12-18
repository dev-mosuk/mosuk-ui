'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

type PageChartTooltipMainProps = {
  code: string;
};

export default function PageChartTooltipMain(props: PageChartTooltipMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ChartTooltip
      </Typography>

      <Demo>
        <PageChartTooltipMainPreview />
        <PageChartTooltipMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageChartTooltipMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-auto', 'p-4')}
    >
      <ChartTooltip variant='primary'>
        <ChartTooltip.Header>Jan</ChartTooltip.Header>
        <ChartTooltip.Item>
          <ChartTooltip.Indicator color='var(--color-chart-1)' />
          <ChartTooltip.Label>Online</ChartTooltip.Label>
          <ChartTooltip.Value>$4.2k</ChartTooltip.Value>
        </ChartTooltip.Item>
        <ChartTooltip.Item>
          <ChartTooltip.Indicator color='var(--color-chart-2)' />
          <ChartTooltip.Label>Retail</ChartTooltip.Label>
          <ChartTooltip.Value>$2.8k</ChartTooltip.Value>
        </ChartTooltip.Item>
      </ChartTooltip>
    </Demo.Preview>
  );
}

function PageChartTooltipMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
