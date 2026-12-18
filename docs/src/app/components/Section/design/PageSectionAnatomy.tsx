import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';

export default function PageSectionAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSectionAnatomyCode />
    </Section>
  );
}

function PageSectionAnatomyCode() {
  // 0. Данные
  const code = `
<Section />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
