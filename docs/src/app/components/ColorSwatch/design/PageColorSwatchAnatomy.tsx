import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorSwatchAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageColorSwatchAnatomyCode />
    </Section>
  );
}

function PageColorSwatchAnatomyCode() {
  // 0. Данные
  const code = `
<ColorSwatch color={parseColor('#000000')} />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}