'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageChartLegendTone() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='tone' className='scroll-mt-14'>
        Tone
      </Typography>

      <Demo>
        <PageChartLegendTonePreview />
        <PageChartLegendToneCode />
      </Demo>
    </Section>
  );
}

function PageChartLegendTonePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-auto', 'p-4')}
    >
      <ChartLegend className='flex-wrap justify-center gap-4'>
        {(
          [
            ChartLegend.ENUMS.Tone.Chart1,
            ChartLegend.ENUMS.Tone.Chart2,
            ChartLegend.ENUMS.Tone.Chart3,
            ChartLegend.ENUMS.Tone.Chart4,
            ChartLegend.ENUMS.Tone.Chart5,
          ]
        ).map((tone, index) => (
          <ChartLegend.Item key={index}>
            <ChartLegend.Indicator tone={tone} />
            <ChartLegend.Label>{tone}</ChartLegend.Label>
          </ChartLegend.Item>
        ))}
      </ChartLegend>
    </Demo.Preview>
  );
}

function PageChartLegendToneCode() {
  // 0. Данные
  const code = `ChartLegend.ENUMS.Tone.Chart1 | Chart2 | ...`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
