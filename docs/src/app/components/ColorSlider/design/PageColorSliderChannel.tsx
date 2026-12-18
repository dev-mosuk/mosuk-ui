'use client';

import { Demo } from '@/shared/app/components/Demo';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';

export default function PageColorSliderChannel() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='channel' className='scroll-mt-14'>
        Channel
      </Typography>

      <Demo>
        <PageColorSliderChannelPreview />
        <PageColorSliderChannelCode />
      </Demo>
    </Section>
  );
}

function PageColorSliderChannelPreview() {
  // 0. Состояние
  const [color, setColor] = useState(parseColor('hsla(200, 80%, 50%, 0.85)'));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-4',
        'h-48',
        'p-6',
      )}
    >
      <ColorPicker value={color} onChange={setColor}>
        <ColorSlider channel='hue' className={classNames('w-64')}>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>

        <ColorSlider channel='alpha' className={classNames('w-64')}>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </ColorPicker>
    </Demo.Preview>
  );
}

function PageColorSliderChannelCode() {
  // 0. Данные
  const code = `
<ColorPicker value={color} onChange={setColor}>
  <ColorSlider channel='hue'>
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>

  <ColorSlider channel='alpha'>
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</ColorPicker>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}