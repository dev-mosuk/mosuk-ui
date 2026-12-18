import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export default function PageKeyboardAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageKeyboardAnatomyCode />
    </Section>
  );
}

function PageKeyboardAnatomyCode() {
  // 0. Данные
  const code = `
<Keyboard>
  <Keyboard.Symbol />
  <Keyboard.Key />
</Keyboard>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
