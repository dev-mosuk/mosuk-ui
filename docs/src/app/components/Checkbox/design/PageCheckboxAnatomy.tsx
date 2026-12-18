import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Checkbox } from '@mosuk/ui/components/Checkbox';

export default function PageCheckboxAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageCheckboxAnatomyCode />
    </Section>
  );
}

function PageCheckboxAnatomyCode() {
  // 0. Данные
  const code = `
<Checkbox>
  <Checkbox.Indicator />
</Checkbox>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
