'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageChartLegendIndicator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='indicator' className='scroll-mt-14'>
        Indicator
      </Typography>

      <Demo>
        <PageChartLegendIndicatorPreview />
        <PageChartLegendIndicatorCode />
      </Demo>
    </Section>
  );
}

function PageChartLegendIndicatorPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-stretch justify-center gap-4',
        'h-auto',
        'p-4',
      )}
    >
      <div className={classNames('flex flex-col gap-2')}>
        <Typography variant='tertiary' type='p3'>
          Dot
        </Typography>
        <ChartLegend indicator={ChartLegend.ENUMS.Indicator.Dot}>
          <ChartLegend.Item>
            <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
            <ChartLegend.Label>Online</ChartLegend.Label>
          </ChartLegend.Item>
          <ChartLegend.Item>
            <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart2} />
            <ChartLegend.Label>Retail</ChartLegend.Label>
          </ChartLegend.Item>
        </ChartLegend>
      </div>

      <div className={classNames('flex flex-col gap-2')}>
        <Typography variant='tertiary' type='p3'>
          Line
        </Typography>
        <ChartLegend indicator={ChartLegend.ENUMS.Indicator.Line}>
          <ChartLegend.Item>
            <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
            <ChartLegend.Label>Online</ChartLegend.Label>
          </ChartLegend.Item>
          <ChartLegend.Item>
            <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart2} />
            <ChartLegend.Label>Retail</ChartLegend.Label>
          </ChartLegend.Item>
        </ChartLegend>
      </div>
    </Demo.Preview>
  );
}

function PageChartLegendIndicatorCode() {
  // 0. Данные
  const code = `
<ChartLegend indicator={ChartLegend.ENUMS.Indicator.Dot}>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
    <ChartLegend.Label>Online</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>

<ChartLegend indicator={ChartLegend.ENUMS.Indicator.Line}>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
    <ChartLegend.Label>Online</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
