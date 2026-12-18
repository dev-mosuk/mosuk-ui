'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function PageSliderRange() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='range' className='scroll-mt-14'>Range</Typography>

      <Demo>
        <PageSliderRangePreview />
        <PageSliderRangeCode />
      </Demo>
    </Section>
  );
}

function PageSliderRangePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Slider defaultValue={[25, 75]} className={classNames('w-64')}>
        <Slider.Value />
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} />
          <Slider.Thumb index={1} />
        </Slider.Track>
      </Slider>
    </Demo.Preview>
  );
}

function PageSliderRangeCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Slider defaultValue={[25, 75]} className={classNames('w-64')}>
      <Slider.Value />
      <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} />
          <Slider.Thumb index={1} />
        </Slider.Track>
    </Slider>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
