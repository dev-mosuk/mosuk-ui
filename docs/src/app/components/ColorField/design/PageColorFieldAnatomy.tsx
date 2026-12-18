import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorFieldAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageColorFieldAnatomyCode />
    </Section>
  );
}

function PageColorFieldAnatomyCode() {
  // 0. Данные
  const code = `
<ColorField>
  <ColorField.Group>
    <ColorField.Prefix />
  <ColorField.Input />
    <ColorField.Suffix />
  </ColorField.Group>
</ColorField>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}