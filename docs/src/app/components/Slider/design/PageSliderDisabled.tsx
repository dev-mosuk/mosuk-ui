'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function PageSliderDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageSliderDisabledPreview />
        <PageSliderDisabledCode />
      </Demo>
    </Section>
  );
}

function PageSliderDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Slider defaultValue={40} isDisabled className={classNames('w-64')}>
        <Slider.Value />
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
    </Demo.Preview>
  );
}

function PageSliderDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Slider defaultValue={40} isDisabled className={classNames('w-64')}>
      <Slider.Value />
      <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
    </Slider>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
