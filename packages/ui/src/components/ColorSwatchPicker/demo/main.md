```tsx
'use client';

import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';
import { Check } from 'lucide-react';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

const PRESET_HEX = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'] as const;

export default function Example() {
  const [color, setColor] = useState<Color>(parseColor('#3b82f6'));

  return (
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
            <Check strokeWidth={2} className='size-3' />
          </ColorSwatchPicker.Indicator>
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}
```