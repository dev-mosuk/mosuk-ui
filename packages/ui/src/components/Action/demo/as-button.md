```tsx
import { Action } from '@mosuk/ui/components/Action';

export function DisabledAction() {
  return (
    <Action as="button" type="button" isDisabled press="scale" className="px-4 py-2">
      Недоступно
    </Action>
  );
}
```