import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function PageProgressCircleAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageProgressCircleAnatomyCode />
    </Section>
  );
}

function PageProgressCircleAnatomyCode() {
  // 0. Данные
  const code = `
<ProgressCircle>
  <ProgressCircle.Indicator />
</ProgressCircle>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
