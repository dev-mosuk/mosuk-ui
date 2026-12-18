import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export default function PageButtonGroupAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageButtonGroupAnatomyCode />
    </Section>
  );
}

function PageButtonGroupAnatomyCode() {
  // 0. Данные
  const code = `
<ButtonGroup>
  <Button />
  <ButtonGroup.Separator />
  <Button />
</ButtonGroup>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
