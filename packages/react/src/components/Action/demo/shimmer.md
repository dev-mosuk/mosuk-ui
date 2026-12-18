```tsx
import { Action } from '@mosuk/ui/components/Action';

export function ShimmerCard() {
  return (
    <Action
      press="ripple"
      animation="shimmer"
      className="rounded-2xl p-6 action-fill-white"
    >
      Контент карточки
    </Action>
  );
}
```