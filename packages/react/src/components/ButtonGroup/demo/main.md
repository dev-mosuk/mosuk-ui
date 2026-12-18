```tsx
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';

export default function Example() {
  return (
    <ButtonGroup variant="primary" size={8}>
      <Button>
        <AlignLeft strokeWidth={2} />
        Слева
      </Button>
      <ButtonGroup.Separator />
      <Button>
        <AlignCenter strokeWidth={2} />
        Центр
      </Button>
      <ButtonGroup.Separator />
      <Button>
        <AlignRight strokeWidth={2} />
        Справа
      </Button>
    </ButtonGroup>
  );
}
```