import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Video } from '@mosuk/ui/components/Video';

export default function PageVideoAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageVideoAnatomyCode />
    </Section>
  );
}

function PageVideoAnatomyCode() {
  // 0. Данные
  const code = `
<Video />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
