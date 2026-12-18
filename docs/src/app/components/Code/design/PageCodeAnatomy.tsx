import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Code as KitCode } from '@mosuk/ui/components/Code';

export default function PageCodeAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageCodeAnatomyCode />
    </Section>
  );
}

function PageCodeAnatomyCode() {
  // 0. Данные
  const code = `
<Code />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
