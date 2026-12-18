import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageColorAreaAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageColorAreaAnatomyCode />
    </Section>
  );
}

function PageColorAreaAnatomyCode() {
  // 0. Данные
  const code = `
<ColorArea>
  <ColorArea.Thumb />
</ColorArea>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}