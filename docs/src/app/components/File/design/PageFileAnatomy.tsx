import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { File } from '@mosuk/ui/components/File';

export default function PageFileAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageFileAnatomyCode />
    </Section>
  );
}

function PageFileAnatomyCode() {
  // 0. Данные
  const code = `
<File>
  <File.View />
  <File.Fallback>
    <File.Icon />
  </File.Fallback>
</File>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
