import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Article } from '@mosuk/ui/components/Article';

export default function PageArticleAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageArticleAnatomyCode />
    </Section>
  );
}

function PageArticleAnatomyCode() {
  // 0. Данные
  const code = `
<Article />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
