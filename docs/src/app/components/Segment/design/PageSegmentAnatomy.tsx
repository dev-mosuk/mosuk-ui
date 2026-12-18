import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Segment } from '@mosuk/ui/components/Segment';

export default function PageSegmentAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageSegmentAnatomyCode />
    </Section>
  );
}

function PageSegmentAnatomyCode() {
  // 0. Данные
  const code = `
<Segment>
  <Segment.Button />
  <Segment.Indicator />
</Segment>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
