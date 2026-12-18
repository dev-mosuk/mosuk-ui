```tsx
'use client';

import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('hsb(30, 90%, 95%)')}>
      <ColorArea isShowDots className='h-40 w-64'>
        <ColorArea.Thumb />
      </ColorArea>
    </ColorPicker>
  );
}
```