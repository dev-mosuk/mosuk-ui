```tsx
import { Toggle } from '@mosuk/ui/components/Toggle';

export function OutlineToggle() {
  return (
    <Toggle variant="outline" defaultValue="1">
      <Toggle.Button value="1">Один</Toggle.Button>
      <Toggle.Button value="2">Два</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```