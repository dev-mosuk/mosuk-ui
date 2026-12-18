import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { AreaChart } from '@mosuk/ui/components/AreaChart';

export default function PageAreaChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageAreaChartAnatomyCode />
    </Section>
  );
}

function PageAreaChartAnatomyCode() {
  // 0. Данные
  const code = `
<AreaChart>
  <AreaChart.Grid />
  <AreaChart.XAxis />
  <AreaChart.YAxis />
  <AreaChart.Area />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
</AreaChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
