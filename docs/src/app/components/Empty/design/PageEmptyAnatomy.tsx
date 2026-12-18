import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Empty } from '@mosuk/ui/components/Empty';

export default function PageEmptyAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageEmptyAnatomyCode />
    </Section>
  );
}

function PageEmptyAnatomyCode() {
  // 0. Данные
  const code = `
<Empty>
  <Empty.Icon />
  <Empty.Subject />
  <Empty.Comment />
  <Empty.Button />
</Empty>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
