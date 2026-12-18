```tsx
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';

const colors = ['#22c55e', '#eab308', '#ef4444'].map((h) => parseColor(h));

export default function Example() {
  return (
    <ColorSwatchPicker
      defaultValue={colors[0]}
      layout='stack'
      variant='square'
      size='sm'
      aria-label='Статусы'
    >
      {colors.map((c, index) => (
        <ColorSwatchPicker.Item key={index} color={c}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}
```