import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { RadialChart } from '@mosuk/ui/components/RadialChart';

export default function PageRadialChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageRadialChartAnatomyCode />
    </Section>
  );
}

function PageRadialChartAnatomyCode() {
  // 0. Данные
  const code = `
<RadialChart>
  <RadialChart.Bar dataKey='value'>
    <RadialChart.Cell />
  </RadialChart.Bar>
  <RadialChart.Tooltip content={<RadialChart.TooltipContent />} />
</RadialChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
