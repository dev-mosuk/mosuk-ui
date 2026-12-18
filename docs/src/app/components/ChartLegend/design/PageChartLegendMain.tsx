'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

type PageChartLegendMainProps = {
  code: string;
};

export default function PageChartLegendMain(props: PageChartLegendMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ChartLegend
      </Typography>

      <Demo>
        <PageChartLegendMainPreview />
        <PageChartLegendMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageChartLegendMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex flex-col items-stretch justify-center gap-3', 'h-auto', 'p-4')}
    >
      <ChartLegend className='justify-center'>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart3} />
          <ChartLegend.Label>Low</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart2} />
          <ChartLegend.Label>Medium</ChartLegend.Label>
        </ChartLegend.Item>
        <ChartLegend.Item>
          <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
          <ChartLegend.Label>High</ChartLegend.Label>
        </ChartLegend.Item>
      </ChartLegend>
    </Demo.Preview>
  );
}

function PageChartLegendMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
