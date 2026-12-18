```tsx
'use client';

import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#7c3aed'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorSlider channel='hue' className='w-64'>
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}
```