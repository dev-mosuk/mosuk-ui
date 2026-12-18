import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Hint } from '@mosuk/ui/components/Hint';

export default function PageHintAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageHintAnatomyCode />
    </Section>
  );
}

function PageHintAnatomyCode() {
  // 0. Данные
  const code = `
<Hint />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
