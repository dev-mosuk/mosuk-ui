import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Action } from '@mosuk/ui/components/Action';

export default function PageActionAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageActionAnatomyCode />
    </Section>
  );
}

function PageActionAnatomyCode() {
  // 0. Данные
  const code = `
<Action />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
