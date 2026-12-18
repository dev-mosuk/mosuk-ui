```tsx
'use client';

import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#2563eb'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <div className='flex w-64 flex-col gap-3'>
        <ColorArea className='h-32 w-full'>
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider channel='hue'>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </div>
    </ColorPicker>
  );
}
```