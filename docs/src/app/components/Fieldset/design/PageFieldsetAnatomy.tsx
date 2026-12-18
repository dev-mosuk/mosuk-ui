import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function PageFieldsetAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageFieldsetAnatomyCode />
    </Section>
  );
}

function PageFieldsetAnatomyCode() {
  // 0. Данные
  const code = `
<Fieldset>
  <Fieldset.Field>
    <Fieldset.Field.Label />
    <Fieldset.Field.Input />
  </Fieldset.Field>
  <Fieldset.Hint />
</Fieldset>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
