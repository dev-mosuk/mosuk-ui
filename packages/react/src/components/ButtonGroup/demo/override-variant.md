```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export function MixedVariant() {
  return (
    <ButtonGroup variant="ghost" size={8}>
      <Button>Обычная</Button>
      <Button variant="primary">Акцент</Button>
    </ButtonGroup>
  );
}
```