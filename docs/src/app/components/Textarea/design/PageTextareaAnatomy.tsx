import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Textarea } from '@mosuk/ui/components/Textarea';

export default function PageTextareaAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageTextareaAnatomyCode />
    </Section>
  );
}

function PageTextareaAnatomyCode() {
  // 0. Данные
  const code = `
<Textarea />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
