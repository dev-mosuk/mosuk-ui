```tsx
import { Action } from '@mosuk/ui/components/Action';

export function HighlightTile() {
  return (
    <Action press="highlight" className="rounded-xl p-4 action-fill-zinc-50">
      Нажми для highlight
    </Action>
  );
}
```