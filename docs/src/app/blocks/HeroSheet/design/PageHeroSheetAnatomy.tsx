'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHeroSheetAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageHeroSheetAnatomyCode />
    </Section>
  );
}

function PageHeroSheetAnatomyCode() {
  // 0. Данные
  const code = `<HeroSheet>
  <HeroSheet.Hero />
  <HeroSheet.Backdrop />
  <HeroSheet.Sheet>
    <HeroSheet.Sheet.Handle />
  </HeroSheet.Sheet>
</HeroSheet>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
