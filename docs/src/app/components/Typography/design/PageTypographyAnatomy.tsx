import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';

export default function PageTypographyAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageTypographyAnatomyCode />
    </Section>
  );
}

function PageTypographyAnatomyCode() {
  // 0. Данные
  const code = `
<Typography />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
