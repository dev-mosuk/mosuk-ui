```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';

export default function Example() {
  const color = parseColor('#f97316');

  return (
    <ColorPicker defaultValue={color}>
      <ColorPicker.Trigger aria-label='Цвет'>
        <ColorSwatch color={color} />
      </ColorPicker.Trigger>
      <ColorPicker.Popover placement='top end'>
        <p className='px-2 py-1 text-sm'>Панель сверху справа</p>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```