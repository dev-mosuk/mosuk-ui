import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageSeparatorAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSeparatorAnatomyCode />
    </Section>
  );
}

function PageSeparatorAnatomyCode() {
  // 0. Данные
  const code = `
<Separator />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
