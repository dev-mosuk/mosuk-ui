import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { BarChart } from '@mosuk/ui/components/BarChart';

export default function PageBarChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageBarChartAnatomyCode />
    </Section>
  );
}

function PageBarChartAnatomyCode() {
  // 0. Данные
  const code = `
<BarChart>
  <BarChart.Grid />
  <BarChart.XAxis />
  <BarChart.YAxis />
  <BarChart.Bar />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
