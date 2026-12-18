```tsx
import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorField defaultValue={parseColor('#0f172a')} aria-label='Фон'>
      <ColorField.Group variant='primary' isFullWidth>
        <ColorField.Input />
        <ColorField.Suffix>HSL</ColorField.Suffix>
      </ColorField.Group>
    </ColorField>
  );
}
```