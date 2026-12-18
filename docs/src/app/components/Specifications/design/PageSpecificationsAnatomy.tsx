import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Specifications } from '@mosuk/ui/components/Specifications';

export default function PageSpecificationsAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSpecificationsAnatomyCode />
    </Section>
  );
}

function PageSpecificationsAnatomyCode() {
  // 0. Данные
  const code = `
<Specifications>
  <Specifications.Item>
    <Specifications.Item.Term />
    <Specifications.Item.Separator />
    <Specifications.Item.Value />
  </Specifications.Item>
</Specifications>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
