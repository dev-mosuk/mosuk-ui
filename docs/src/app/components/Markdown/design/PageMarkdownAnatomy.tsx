import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Markdown } from '@mosuk/ui/components/Markdown';

export default function PageMarkdownAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageMarkdownAnatomyCode />
    </Section>
  );
}

function PageMarkdownAnatomyCode() {
  // 0. Данные
  const code = `
<Markdown />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
