import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Upload } from '@mosuk/ui/components/Upload';

export default function PageUploadAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageUploadAnatomyCode />
    </Section>
  );
}

function PageUploadAnatomyCode() {
  // 0. Данные
  const code = `
<Upload>
  <Upload.Open />
</Upload>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
