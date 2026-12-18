'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { BarChart } from '@mosuk/ui/components/BarChart';
import { PageBarChartDataConstants } from '@/app/components/BarChart/constants/PageBarChartData.constant';
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function PageBarChartCustomTooltip() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='custom-tooltip' className='scroll-mt-14'>
        Custom tooltip
      </Typography>

      <Demo>
        <PageBarChartCustomTooltipPreview />
        <PageBarChartCustomTooltipCode />
      </Demo>
    </Section>
  );
}

function PageBarChartCustomTooltipPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-64', 'p-4')}
    >
      <BarChart data={PageBarChartDataConstants} className='h-full w-full'>
        <BarChart.Grid vertical={false} />
        <BarChart.XAxis dataKey='month' />
        <BarChart.YAxis width={30} tickFormatter={(v) => `$${v / 1000}k`} />
        <BarChart.Bar dataKey='online' name='Online' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
        <BarChart.Bar dataKey='retail' name='Retail' fill='var(--color-chart-2)' radius={[4, 4, 0, 0]} />
        <BarChart.Bar dataKey='direct' name='Direct' fill='var(--color-chart-3)' radius={[4, 4, 0, 0]} />
        <BarChart.Tooltip
          content={({ active, payload, label }) => (
            <ChartTooltip isActive={!!active} indicator='line'>
              {label != null ? (
                <ChartTooltip.Header>{String(label)}</ChartTooltip.Header>
              ) : null}
              {payload?.map((entry, index) => (
                <ChartTooltip.Item key={index}>
                  <ChartTooltip.Indicator
                    color={
                      typeof entry.color === 'string'
                        ? entry.color
                        : 'var(--color-chart-1)'
                    }
                  />
                  <ChartTooltip.Label>{String(entry.name)}</ChartTooltip.Label>
                  <ChartTooltip.Value>
                    {typeof entry.value === 'number'
                      ? `$${(entry.value / 1000).toFixed(1)}k`
                      : String(entry.value ?? '-')}
                  </ChartTooltip.Value>
                </ChartTooltip.Item>
              ))}
            </ChartTooltip>
          )}
        />
      </BarChart>
    </Demo.Preview>
  );
}

function PageBarChartCustomTooltipCode() {
  // 0. Данные
  const code = `<BarChart.Tooltip
  content={({ active, payload, label }) => (
    <ChartTooltip isActive={!!active} indicator='line'>
      {label != null ? <ChartTooltip.Header>{String(label)}</ChartTooltip.Header> : null}
      {payload?.map((entry, index) => (
        <ChartTooltip.Item key={index}>
          <ChartTooltip.Indicator color={entry.color} />
          <ChartTooltip.Label>{entry.name}</ChartTooltip.Label>
          <ChartTooltip.Value>{\`$\${(entry.value / 1000).toFixed(1)}k\`}</ChartTooltip.Value>
        </ChartTooltip.Item>
      ))}
    </ChartTooltip>
  )}
/>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
