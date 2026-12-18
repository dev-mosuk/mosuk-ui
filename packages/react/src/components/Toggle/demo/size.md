```tsx
import { Toggle } from '@mosuk/ui/components/Toggle';

export function CompactToggle() {
  return (
    <Toggle size={7} defaultValue="x">
      <Toggle.Button value="x">X</Toggle.Button>
      <Toggle.Button value="y">Y</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```