import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Badge } from '@mosuk/ui/components/Badge';

export default function PageBadgeAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageBadgeAnatomyCode />
    </Section>
  );
}

function PageBadgeAnatomyCode() {
  // 0. Данные
  const code = `
<Badge>
  <Badge.Dot />
</Badge>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
