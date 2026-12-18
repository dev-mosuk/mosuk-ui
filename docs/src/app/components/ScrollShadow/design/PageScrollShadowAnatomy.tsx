import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';

export default function PageScrollShadowAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageScrollShadowAnatomyCode />
    </Section>
  );
}

function PageScrollShadowAnatomyCode() {
  // 0. Данные
  const code = `
<ScrollShadow />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
