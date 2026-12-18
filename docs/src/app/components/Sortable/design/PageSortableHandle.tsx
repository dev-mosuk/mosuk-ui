'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSortableItemsConstants } from '@/app/components/Sortable/constants/PageSortableItems.constant';
import classNames from 'classnames';
import { GripVertical } from 'lucide-react';
import { Sortable } from '@mosuk/ui/components/Sortable';
import { useCallback, useState } from 'react';

export default function PageSortableHandle() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='handle' className='scroll-mt-14'>
        Handle
      </Typography>

      <Demo>
        <PageSortableHandlePreview />
        <PageSortableHandleCode />
      </Demo>
    </Section>
  );
}

function PageSortableHandlePreview() {
  // 0. Состояние
  const [items, setItems] = useState(PageSortableItemsConstants);

  // 1. Обработчики
  const getItemValue = useCallback(
    (item: (typeof items)[number]) => item.id,
    [],
  );

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-start justify-center', 'h-64', 'p-4')}
    >
      <Sortable
        value={items}
        getItemValue={getItemValue}
        onValueChange={setItems}
        className={classNames('flex flex-col gap-2', 'w-full max-w-sm')}
      >
        {items.map((item, index) => (
          <Sortable.Item
            key={index}
            value={item.id}
            className={classNames(
              'flex items-center gap-2',
              'rounded-lg border border-zinc-200',
              'bg-white px-2 py-2',
              'text-sm font-medium text-zinc-800',
              'shadow-sm',
            )}
          >
            <Sortable.Item.Handle
              className={classNames(
                'flex items-center justify-center',
                'rounded-md',
                'p-1',
                'text-zinc-500',
                'hover:bg-zinc-100',
              )}
            >
              <GripVertical size={16} strokeWidth={2} />
            </Sortable.Item.Handle>

            <span className={classNames('flex-1 select-text')}>
              {item.label}
            </span>
          </Sortable.Item>
        ))}
      </Sortable>
    </Demo.Preview>
  );
}

function PageSortableHandleCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [items, setItems] = useState([
    { id: '1', label: 'Задача 1' },
    { id: '2', label: 'Задача 2' },
  ]);

  return (
    <Sortable
      value={items}
      getItemValue={(item) => item.id}
      onValueChange={setItems}
      className={classNames('flex flex-col gap-2')}
    >
      {items.map((item, index) => (
        <Sortable.Item
          key={index}
          value={item.id}
          className={classNames('flex items-center gap-2', 'rounded-lg border px-2 py-2')}
        >
          <Sortable.Item.Handle className={classNames('p-1 text-zinc-500')}>
            <GripVertical size={16} strokeWidth={2} />
          </Sortable.Item.Handle>

          <span>{item.label}</span>
        </Sortable.Item>
      ))}
    </Sortable>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
