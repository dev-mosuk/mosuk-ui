'use client';

import { Demo } from '@/shared/app/components/Demo';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';

type PageColorSliderMainProps = {
  code: string;
};

export default function PageColorSliderMain(props: PageColorSliderMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ColorSlider
      </Typography>

      <Demo>
        <PageColorSliderMainPreview />
        <PageColorSliderMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageColorSliderMainPreview() {
  // 0. Состояние
  const [color, setColor] = useState(parseColor('#0ea5e9'));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ColorPicker value={color} onChange={setColor}>
        <ColorSlider channel='hue' className={classNames('w-64')}>
          <ColorSlider.Output />
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </ColorPicker>
    </Demo.Preview>
  );
}

function PageColorSliderMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}