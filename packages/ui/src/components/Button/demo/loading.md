```tsx
import { Button } from '@mosuk/ui/components/Button';

export function Saving({ isSaving }: { isSaving: boolean }) {
  return (
    <Button
      size={8}
      variant="primary"
      type="submit"
      isLoading={isSaving}
      isDisabled={isSaving}
    >
      Сохранить
    </Button>
  );
}
```