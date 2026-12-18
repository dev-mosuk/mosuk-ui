```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function VerticalGroup() {
  return (
    <ButtonGroup orientation="vertical" variant="outline" size={8}>
      <Button>Вверх</Button>
      <ButtonGroup.Separator />
      <Button>Вниз</Button>
    </ButtonGroup>
  );
}
```