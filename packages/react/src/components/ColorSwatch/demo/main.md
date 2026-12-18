```tsx
'use client';

import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';

export default function Example() {
  return (
    <ColorSwatch
      color={parseColor('#3b82f6')}
      size='md'
      shape='circle'
      aria-label='Синий'
    />
  );
}
```