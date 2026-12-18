```tsx
'use client';

import { Button } from '@mosuk/ui/components/Button';
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';

export default function Example() {
  return (
    <ButtonActions className="w-full gap-2">
      <Button variant="ghost">Отмена</Button>
      <Button variant="primary">Сохранить</Button>
    </ButtonActions>
  );
}
```