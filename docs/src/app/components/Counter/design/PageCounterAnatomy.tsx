import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Counter } from '@mosuk/ui/components/Counter';

export default function PageCounterAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageCounterAnatomyCode />
    </Section>
  );
}

function PageCounterAnatomyCode() {
  // 0. Данные
  const code = `
<Counter />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
