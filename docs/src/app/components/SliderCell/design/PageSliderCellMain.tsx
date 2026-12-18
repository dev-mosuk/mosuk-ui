'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

type PageSliderCellMainProps = {
  code: string;
};

export default function PageSliderCellMain(props: PageSliderCellMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>CellSlider</Typography>

      <Demo>
        <PageSliderCellMainPreview />
        <PageSliderCellMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSliderCellMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <CellSlider defaultValue={55} className={classNames('w-72')}>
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

function PageSliderCellMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
