```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function DisabledGroup() {
  return (
    <ButtonGroup isDisabled variant="primary" size={8}>
      <Button>Недоступно A</Button>
      <Button>Недоступно B</Button>
    </ButtonGroup>
  );
}
```