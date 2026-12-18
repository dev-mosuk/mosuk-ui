import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Resizable } from '@mosuk/ui/layout/Resizable';

export default function PageResizableAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageResizableAnatomyCode />
    </Section>
  );
}

function PageResizableAnatomyCode() {
  // 0. Данные
  const code = `
<Resizable>
  <Resizable.Panel />
  <Resizable.Handle />
  <Resizable.Panel />
</Resizable>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
