import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function PageChartTooltipAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageChartTooltipAnatomyCode />
    </Section>
  );
}

function PageChartTooltipAnatomyCode() {
  // 0. Данные
  const code = `
<ChartTooltip>
  <ChartTooltip.Header />
  <ChartTooltip.Item>
    <ChartTooltip.Indicator />
    <ChartTooltip.Label />
    <ChartTooltip.Value />
  </ChartTooltip.Item>
</ChartTooltip>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
