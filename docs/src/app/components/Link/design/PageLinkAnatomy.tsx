import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Link } from '@mosuk/ui/components/Link';

export default function PageLinkAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageLinkAnatomyCode />
    </Section>
  );
}

function PageLinkAnatomyCode() {
  // 0. Данные
  const code = `
<Link>
  <Link.Icon />
</Link>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
