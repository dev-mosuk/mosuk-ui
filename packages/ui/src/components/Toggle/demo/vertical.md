```tsx
import { Toggle } from '@mosuk/ui/components/Toggle';

export function VerticalToggle() {
  return (
    <Toggle orientation="vertical" defaultValue="a" variant="secondary">
      <Toggle.Button value="a">Пункт A</Toggle.Button>
      <Toggle.Button value="b">Пункт B</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```