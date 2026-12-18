import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';

export default function PageBreadcrumbsAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageBreadcrumbsAnatomyCode />
    </Section>
  );
}

function PageBreadcrumbsAnatomyCode() {
  // 0. Данные
  const code = `
<Breadcrumbs>
  <Breadcrumbs.Button />
  <Breadcrumbs.Icon />
  <Breadcrumbs.Button />
</Breadcrumbs>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
