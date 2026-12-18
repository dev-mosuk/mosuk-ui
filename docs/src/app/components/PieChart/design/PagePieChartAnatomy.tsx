import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { PieChart } from '@mosuk/ui/components/PieChart';

export default function PagePieChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PagePieChartAnatomyCode />
    </Section>
  );
}

function PagePieChartAnatomyCode() {
  // 0. Данные
  const code = `
<PieChart>
  <PieChart.Pie dataKey='value' nameKey='name'>
    <PieChart.Cell />
  </PieChart.Pie>
  <PieChart.Tooltip content={<PieChart.TooltipContent />} />
</PieChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
