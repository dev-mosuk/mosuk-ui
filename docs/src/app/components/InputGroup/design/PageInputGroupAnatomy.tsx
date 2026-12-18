import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';

export default function PageInputGroupAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageInputGroupAnatomyCode />
    </Section>
  );
}

function PageInputGroupAnatomyCode() {
  // 0. Данные
  const code = `
<InputGroup>
  <InputGroup.Prefix />
  <Input />
  <InputGroup.Postfix />
</InputGroup>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
