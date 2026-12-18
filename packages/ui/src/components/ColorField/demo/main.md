```tsx
'use client';

import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

export default function Example() {
  const [color, setColor] = useState<Color | null>(parseColor('#2563eb'));

  return (
    <ColorField value={color} onChange={setColor} isFullWidth aria-label='Цвет' className='w-72'>
      <ColorField.Group variant='secondary' isFullWidth>
        <ColorField.Prefix>
          {color ? <ColorSwatch color={color} size='sm' /> : null}
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}
```