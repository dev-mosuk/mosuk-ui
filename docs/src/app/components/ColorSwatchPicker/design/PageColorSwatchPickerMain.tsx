'use client';

import { Demo } from '@/shared/app/components/Demo';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';
import { Check } from 'lucide-react';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

type PageColorSwatchPickerMainProps = {
  code: string;
};

export default function PageColorSwatchPickerMain(props: PageColorSwatchPickerMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        ColorSwatchPicker
      </Typography>

      <Demo>
        <PageColorSwatchPickerMainPreview />
        <PageColorSwatchPickerMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

const PRESET_HEX = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

function PageColorSwatchPickerMainPreview() {
  // 0. Состояние
  const [color, setColor] = useState<Color>(parseColor('#3b82f6'));

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <ColorSwatchPicker
        value={color}
        onChange={setColor}
        layout='grid'
        size='md'
        variant='circle'
        aria-label='Палитра'
      >
        {PRESET_HEX.map((hex, index) => (
          <ColorSwatchPicker.Item key={index} color={parseColor(hex)}>
            <ColorSwatchPicker.Swatch />
            <ColorSwatchPicker.Indicator>
              <Check strokeWidth={2} className={classNames('size-3')} />
            </ColorSwatchPicker.Indicator>
          </ColorSwatchPicker.Item>
        ))}
      </ColorSwatchPicker>
    </Demo.Preview>
  );
}

function PageColorSwatchPickerMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}