```tsx
import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export function VerticalActions() {
  return (
    <ButtonActions orientation="vertical" align="stretch" className="w-64">
      <Button className="w-full">Продолжить</Button>
      <Button variant="ghost" className="w-full">
        Пропустить
      </Button>
    </ButtonActions>
  );
}
```