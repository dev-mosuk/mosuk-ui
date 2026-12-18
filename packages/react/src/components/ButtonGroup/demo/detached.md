```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function DetachedGroup() {
  return (
    <ButtonGroup isDetached variant="secondary" size={8}>
      <Button>Один</Button>
      <ButtonGroup.Separator />
      <Button>Два</Button>
    </ButtonGroup>
  );
}
```