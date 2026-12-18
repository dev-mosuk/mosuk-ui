```tsx
'use client';

import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('hsl(220, 85%, 55%)'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorArea className='h-40 w-64'>
        <ColorArea.Thumb />
      </ColorArea>
    </ColorPicker>
  );
}
```