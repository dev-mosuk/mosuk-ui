'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';
import { useState } from 'react';

export default function PageSliderCellControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageSliderCellControlledPreview />
        <PageSliderCellControlledCode />
      </Demo>
    </Section>
  );
}

function PageSliderCellControlledPreview() {
  // 0. Состояние
  const [value, setValue] = useState(55);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3', 'p-6')}>
      <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
        {`value={${value}}`}
      </Typography>

      <CellSlider
        value={value}
        onValueChange={(next) => setValue(next as number)}
        className={classNames('w-full', 'max-w-md')}
      >
        <CellSlider.Label>Яркость</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>
    </Demo.Preview>
  );
}

function PageSliderCellControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState(55);

  return (
    <CellSlider
      value={value}
      onValueChange={(next) => setValue(next as number)}
      className={classNames('w-72')}
    >
      <CellSlider.Label>Яркость</CellSlider.Label>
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
