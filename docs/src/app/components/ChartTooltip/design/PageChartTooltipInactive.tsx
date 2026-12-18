'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function PageChartTooltipInactive() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='inactive' className='scroll-mt-14'>
        Inactive
      </Typography>

      <Demo>
        <PageChartTooltipInactivePreview />
        <PageChartTooltipInactiveCode />
      </Demo>
    </Section>
  );
}

function PageChartTooltipInactivePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-auto', 'p-4')}
    >
      <ChartTooltip isActive={false}>
        <ChartTooltip.Header>Hidden</ChartTooltip.Header>
      </ChartTooltip>
      <Typography variant='tertiary' type='p3'>
        ChartTooltip with isActive=false renders null
      </Typography>
    </Demo.Preview>
  );
}

function PageChartTooltipInactiveCode() {
  // 0. Данные
  const code = `<ChartTooltip isActive={false}>...</ChartTooltip>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
