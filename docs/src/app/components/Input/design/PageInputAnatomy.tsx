import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Input } from '@mosuk/ui/components/Input';

export default function PageInputAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageInputAnatomyCode />
    </Section>
  );
}

function PageInputAnatomyCode() {
  // 0. Данные
  const code = `
<Input />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
