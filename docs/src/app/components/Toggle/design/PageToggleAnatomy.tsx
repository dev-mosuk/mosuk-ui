import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Toggle } from '@mosuk/ui/components/Toggle';

export default function PageToggleAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageToggleAnatomyCode />
    </Section>
  );
}

function PageToggleAnatomyCode() {
  // 0. Данные
  const code = `
<Toggle>
  <Toggle.Button />
  <Toggle.Indicator />
</Toggle>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
