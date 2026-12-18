'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSliderStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`size, variant, orientation на Slider. Токены --slider-track, --slider-color, --slider-size-prop; утилиты slider-size-*, slider-variant-*, slider-orientation-*.
className на корне — w-*/h-*; не --slider-track на wrapper. Состав слотов: Value, Track, Indicator, Thumb, Steps.`}
      </Typography>
    </Section>
  );
}