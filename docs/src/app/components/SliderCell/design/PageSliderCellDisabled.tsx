'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function PageSliderCellDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageSliderCellDisabledPreview />
        <PageSliderCellDisabledCode />
      </Demo>
    </Section>
  );
}

function PageSliderCellDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <CellSlider defaultValue={55} isDisabled className={classNames('w-72')}>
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

function PageSliderCellDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <CellSlider defaultValue={55} isDisabled className={classNames('w-72')}>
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
