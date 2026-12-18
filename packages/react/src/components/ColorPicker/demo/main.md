```tsx
'use client';

import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#7c3aed'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorPicker.Trigger aria-label='Выбор цвета'>
        <ColorSwatch color={color} size='lg' />
      </ColorPicker.Trigger>

      <ColorPicker.Popover>
        <div className='flex flex-col gap-3 p-3'>
          <ColorArea className='h-32 w-56'>
            <ColorArea.Thumb />
          </ColorArea>

          <ColorSlider channel='hue' className='w-56'>
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>
        </div>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```