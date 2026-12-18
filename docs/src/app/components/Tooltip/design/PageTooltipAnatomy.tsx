import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Tooltip } from '@mosuk/ui/components/Tooltip';

export default function PageTooltipAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageTooltipAnatomyCode />
    </Section>
  );
}

function PageTooltipAnatomyCode() {
  // 0. Данные
  const code = `
<Tooltip>
  <Tooltip.Open />
  <Tooltip.Content>
    <Tooltip.Content.Arrow />
  </Tooltip.Content>
</Tooltip>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
