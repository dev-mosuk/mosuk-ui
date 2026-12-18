import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function PageChartLegendAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageChartLegendAnatomyCode />
    </Section>
  );
}

function PageChartLegendAnatomyCode() {
  // 0. Данные
  const code = `
<ChartLegend>
  <ChartLegend.Item>
    <ChartLegend.Indicator />
    <ChartLegend.Label />
  </ChartLegend.Item>
</ChartLegend>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
