import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export default function PageButtonActionsAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageButtonActionsAnatomyCode />
    </Section>
  );
}

function PageButtonActionsAnatomyCode() {
  // 0. Данные
  const code = `
<ButtonActions />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
