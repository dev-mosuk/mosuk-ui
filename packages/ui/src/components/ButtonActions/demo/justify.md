```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export function Justified() {
  return (
    <ButtonActions align="justify" className="w-full">
      <Button variant="ghost">Назад</Button>
      <Button variant="primary">Далее</Button>
    </ButtonActions>
  );
}
```