'use client';

import { Demo } from '@/shared/app/components/Demo';
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';

type PageColorPickerMainProps = {
  code: string;
};

export default function PageColorPickerMain(props: PageColorPickerMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ColorPicker
      </Typography>

      <Demo>
        <PageColorPickerMainPreview />
        <PageColorPickerMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageColorPickerMainPreview() {
  // 0. Состояние
  const [color, setColor] = useState(parseColor('#7c3aed'));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ColorPicker value={color} onChange={setColor}>
        <ColorPicker.Trigger aria-label='Выбор цвета'>
          <ColorSwatch color={color} size='lg' />
        </ColorPicker.Trigger>

        <ColorPicker.Popover>
          <div className={classNames('flex flex-col gap-3', 'p-3')}>
            <ColorArea className={classNames('h-32 w-56')}>
              <ColorArea.Thumb />
            </ColorArea>

            <ColorSlider channel='hue' className={classNames('w-56')}>
              <ColorSlider.Track>
                <ColorSlider.Thumb />
              </ColorSlider.Track>
            </ColorSlider>
          </div>
        </ColorPicker.Popover>
      </ColorPicker>
    </Demo.Preview>
  );
}

function PageColorPickerMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}