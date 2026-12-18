import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { LineChart } from '@mosuk/ui/components/LineChart';

export default function PageLineChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageLineChartAnatomyCode />
    </Section>
  );
}

function PageLineChartAnatomyCode() {
  // 0. Данные
  const code = `
<LineChart>
  <LineChart.Grid />
  <LineChart.XAxis />
  <LineChart.YAxis />
  <LineChart.Line />
  <LineChart.Tooltip content={<LineChart.TooltipContent />} />
</LineChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
