'use client';

import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageHeroSheetStyling() {
  const vars = `--hero-sheet-progress
--hero-sheet-overlap
--hero-sheet-stage-offset
--hero-sheet-bg
--hero-sheet-hero-bg
--hero-sheet-shadow
--hero-sheet-shadow-color
--hero-sheet-stick
--hero-sheet-direction
--hero-sheet-variant`;

  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Корень помечен mosuk-hero-sheet и data-direction / data-variant / data-progress.
Радиус и тень sheet обычно связывают с --hero-sheet-progress.
Utilities: hero-sheet-direction-* и hero-sheet-variant-*.`}
      </Typography>

      <Code language='text' code={vars} />
    </Section>
  );
}