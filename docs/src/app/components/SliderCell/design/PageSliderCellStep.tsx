'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function PageSliderCellStep() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='step' className='scroll-mt-14'>Step</Typography>

      <Demo>
        <PageSliderCellStepPreview />
        <PageSliderCellStepCode />
      </Demo>
    </Section>
  );
}

function PageSliderCellStepPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <CellSlider
        defaultValue={50}
        step={1}
        min={0}
        max={100}
        className={classNames('w-72')}
      >
        <CellSlider.Label>Громкость</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>
    </Demo.Preview>
  );
}

function PageSliderCellStepCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <CellSlider
      defaultValue={50}
      step={1}
      min={0}
      max={100}
      className={classNames('w-72')}
    >
      <CellSlider.Label>Громкость</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
    </CellSlider>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
