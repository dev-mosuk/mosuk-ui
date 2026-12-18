import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Card } from '@mosuk/ui/components/Card';

export default function PageCardAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageCardAnatomyCode />
    </Section>
  );
}

function PageCardAnatomyCode() {
  // 0. Данные
  const code = `
<Card />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
