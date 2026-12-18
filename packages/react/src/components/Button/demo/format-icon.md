```tsx
import { Settings } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';

export function IconOnly() {
  return (
    <Button size={8} variant="secondary" format="icon" press="scale" aria-label="Настройки">
      <Settings strokeWidth={2} />
    </Button>
  );
}
```