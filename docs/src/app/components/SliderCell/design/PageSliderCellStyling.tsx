'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSliderCellStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Импорт CellSlider из @mosuk/ui/components/SliderCell. size, variant на корне; --cell-slider-bg, --cell-slider-fill, --cell-slider-label и др. — только модуль.
Утилиты cell-slider-size-*, cell-slider-variant-*. w-* на корне; без parent --cell-slider-*.`}
      </Typography>
    </Section>
  );
}