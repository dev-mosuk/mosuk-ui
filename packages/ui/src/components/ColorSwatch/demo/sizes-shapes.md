```tsx
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';

const color = parseColor('#e8792e');

export default function Example() {
  return (
    <div className='flex flex-wrap items-end gap-3'>
      <ColorSwatch color={color} size='xs' />
      <ColorSwatch color={color} size='sm' shape='square' />
      <ColorSwatch color={color} size='lg' />
      <ColorSwatch color={color} size='xl' shape='square' />
    </div>
  );
}
```