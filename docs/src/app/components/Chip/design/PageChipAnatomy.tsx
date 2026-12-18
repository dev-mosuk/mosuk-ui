import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Chip } from '@mosuk/ui/components/Chip';

export default function PageChipAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageChipAnatomyCode />
    </Section>
  );
}

function PageChipAnatomyCode() {
  // 0. Данные
  const code = `
<Chip />`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
