import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function PageProgressBarAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageProgressBarAnatomyCode />
    </Section>
  );
}

function PageProgressBarAnatomyCode() {
  // 0. Данные
  const code = `
<ProgressBar>
  <ProgressBar.Indicator />
</ProgressBar>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
