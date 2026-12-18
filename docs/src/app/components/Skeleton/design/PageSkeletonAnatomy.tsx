import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function PageSkeletonAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSkeletonAnatomyCode />
    </Section>
  );
}

function PageSkeletonAnatomyCode() {
  // 0. Данные
  const code = `
<Skeleton />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
