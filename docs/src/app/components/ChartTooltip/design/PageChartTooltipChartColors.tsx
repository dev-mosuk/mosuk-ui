'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function PageChartTooltipChartColors() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='chart-colors' className='scroll-mt-14'>
        Chart colors
      </Typography>

      <Demo>
        <PageChartTooltipChartColorsPreview />
        <PageChartTooltipChartColorsCode />
      </Demo>
    </Section>
  );
}

function PageChartTooltipChartColorsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-auto', 'p-4')}
    >
      <div className={classNames('flex flex-col gap-4')}>
        <ChartTooltip>
          <ChartTooltip.Header>All Chart Colors</ChartTooltip.Header>
          {(
            [
              ['chart-1', 'Lightest', 'var(--color-chart-1)'],
              ['chart-2', 'Light', 'var(--color-chart-2)'],
              ['chart-3', 'Accent', 'var(--color-chart-3)'],
              ['chart-4', 'Darkest', 'var(--color-chart-4)'],
            ]
          ).map((row, index) => (
            <ChartTooltip.Item key={index}>
              <ChartTooltip.Indicator color={row[2]} />
              <ChartTooltip.Label>{row[0]}</ChartTooltip.Label>
              <ChartTooltip.Value>{row[1]}</ChartTooltip.Value>
            </ChartTooltip.Item>
          ))}
        </ChartTooltip>
        <ChartTooltip indicator='line'>
          <ChartTooltip.Header>Line Indicators</ChartTooltip.Header>
          {(
            [
              ['chart-1', 'Lightest', 'var(--color-chart-1)'],
              ['chart-2', 'Light', 'var(--color-chart-2)'],
              ['chart-3', 'Accent', 'var(--color-chart-3)'],
              ['chart-4', 'Darkest', 'var(--color-chart-4)'],
            ]
          ).map((row, index) => (
            <ChartTooltip.Item key={index}>
              <ChartTooltip.Indicator color={row[2]} />
              <ChartTooltip.Label>{row[0]}</ChartTooltip.Label>
              <ChartTooltip.Value>{row[1]}</ChartTooltip.Value>
            </ChartTooltip.Item>
          ))}
        </ChartTooltip>
      </div>
    </Demo.Preview>
  );
}

function PageChartTooltipChartColorsCode() {
  // 0. Данные
  const code = `<ChartTooltip indicator='line'>...</ChartTooltip>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
