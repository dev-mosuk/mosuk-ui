'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function PageSliderCellGroup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='group' className='scroll-mt-14'>Group</Typography>

      <Demo>
        <PageSliderCellGroupPreview />
        <PageSliderCellGroupCode />
      </Demo>
    </Section>
  );
}

function PageSliderCellGroupPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center',
        'gap-2',
        'h-56',
        'p-6',
      )}
    >
      <div className={classNames('flex flex-col gap-2', 'w-72')}>
        <CellSlider defaultValue={70} variant='secondary'>
          <CellSlider.Label>Яркость</CellSlider.Label>
          <CellSlider.Value />
          <CellSlider.Track>
            <CellSlider.Indicator />
            <CellSlider.Thumb />
          </CellSlider.Track>
        </CellSlider>

        <CellSlider defaultValue={40} variant='secondary'>
          <CellSlider.Label>Громкость</CellSlider.Label>
          <CellSlider.Value />
          <CellSlider.Track>
            <CellSlider.Indicator />
            <CellSlider.Thumb />
          </CellSlider.Track>
        </CellSlider>

        <CellSlider defaultValue={25} variant='secondary'>
          <CellSlider.Label>Контраст</CellSlider.Label>
          <CellSlider.Value />
          <CellSlider.Track>
            <CellSlider.Indicator />
            <CellSlider.Thumb />
          </CellSlider.Track>
        </CellSlider>
      </div>
    </Demo.Preview>
  );
}

function PageSliderCellGroupCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <div className={classNames('flex flex-col gap-2', 'w-72')}>
      <CellSlider defaultValue={70} variant='secondary'>
        <CellSlider.Label>Яркость</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>

      <CellSlider defaultValue={40} variant='secondary'>
        <CellSlider.Label>Громкость</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>

      <CellSlider defaultValue={25} variant='secondary'>
        <CellSlider.Label>Контраст</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>
    </div>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
