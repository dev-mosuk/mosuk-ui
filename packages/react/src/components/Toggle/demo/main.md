```tsx
'use client';

import { LayoutGrid, List, Table2 } from 'lucide-react';
import { Toggle } from '@mosuk/ui/components/Toggle';
import { useState } from 'react';

export default function Example() {
  const [view, setView] = useState('grid');

  return (
    <Toggle value={view} onChange={setView} variant="primary">
      <Toggle.Button value="grid">
        <LayoutGrid strokeWidth={1.5} />
        Сетка
      </Toggle.Button>
      <Toggle.Button value="list">
        <List strokeWidth={1.5} />
        Список
      </Toggle.Button>
      <Toggle.Button value="table">
        <Table2 strokeWidth={1.5} />
        Таблица
      </Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```