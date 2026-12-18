```tsx
'use client';

import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';

export default function Example() {
  return (
    <Empty>
      <Empty.Icon>
        <Inbox strokeWidth={1.5} />
      </Empty.Icon>
      <Empty.Subject>Пока пусто</Empty.Subject>
      <Empty.Comment type='p3' variant='tertiary'>
        Добавьте первый элемент.
      </Empty.Comment>
      <Empty.Button variant='primary' size={8}>
        Создать
      </Empty.Button>
    </Empty>
  );
}
```