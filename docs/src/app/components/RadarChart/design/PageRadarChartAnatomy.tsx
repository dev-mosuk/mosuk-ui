import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { RadarChart } from '@mosuk/ui/components/RadarChart';

export default function PageRadarChartAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageRadarChartAnatomyCode />
    </Section>
  );
}

function PageRadarChartAnatomyCode() {
  // 0. Данные
  const code = `
<RadarChart>
  <RadarChart.Grid />
  <RadarChart.AngleAxis />
  <RadarChart.Radar />
  <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
</RadarChart>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
