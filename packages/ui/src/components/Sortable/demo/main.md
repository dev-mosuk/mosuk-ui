```tsx
'use client';

import classNames from 'classnames';
import { Sortable } from '@mosuk/ui/components/Sortable';
import { useCallback, useState } from 'react';

type Item = { id: string; label: string };

const initial: Item[] = [
  { id: '1', label: 'Первый' },
  { id: '2', label: 'Второй' },
  { id: '3', label: 'Третий' },
];

export default function Example() {
  const [items, setItems] = useState(initial);
  const getItemValue = useCallback((item: Item) => item.id, []);

  return (
    <Sortable
      value={items}
      getItemValue={getItemValue}
      onValueChange={setItems}
      className={classNames('flex flex-col', 'gap-2', 'w-full max-w-sm')}
    >
      {items.map((item, index) => (
        <Sortable.Item
          key={index}
          value={item.id}
          className={classNames(
            'rounded-lg border border-zinc-200',
            'bg-white px-3 py-2.5',
            'text-sm font-medium',
          )}
        >
          {item.label}
        </Sortable.Item>
      ))}
    </Sortable>
  );
}
```