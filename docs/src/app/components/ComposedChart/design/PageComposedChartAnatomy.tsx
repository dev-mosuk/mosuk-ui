import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';

export default function PageComposedChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageComposedChartAnatomyCode />
    </Section>
  );
}

function PageComposedChartAnatomyCode() {
  // 0. Данные
  const code = `
<ComposedChart>
  <ComposedChart.Grid />
  <ComposedChart.XAxis />
  <ComposedChart.YAxis />
  <ComposedChart.Bar />
  <ComposedChart.Line />
  <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
</ComposedChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
