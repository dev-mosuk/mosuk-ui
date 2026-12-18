'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSortableItemsConstants } from '@/app/components/Sortable/constants/PageSortableItems.constant';
import classNames from 'classnames';
import { Sortable } from '@mosuk/ui/components/Sortable';
import { useCallback, useState } from 'react';

export default function PageSortableOverlay() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='overlay' className='scroll-mt-14'>
        Overlay
      </Typography>

      <Demo>
        <PageSortableOverlayPreview />
        <PageSortableOverlayCode />
      </Demo>
    </Section>
  );
}

function PageSortableOverlayPreview() {
  // 0. Состояние
  const [items, setItems] = useState(PageSortableItemsConstants);

  // 1. Обработчики
  const getItemValue = useCallback(
    (item: (typeof items)[number]) => item.id,
    [],
  );

  const resolveLabel = (id: string) =>
    items.find((item) => item.id === id)?.label ?? id;

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-start justify-center', 'h-64', 'p-4')}
    >
      <Sortable
        value={items}
        getItemValue={getItemValue}
        onValueChange={setItems}
        hasPlaceholder
        className={classNames('flex flex-col gap-2', 'w-full max-w-sm')}
      >
        {items.map((item, index) => (
          <Sortable.Item
            key={index}
            value={item.id}
            className={classNames(
              'flex items-center',
              'rounded-lg border border-zinc-200',
              'bg-white px-3 py-2.5',
              'text-sm font-medium text-zinc-800',
              'shadow-sm',
            )}
          >
            {item.label}
          </Sortable.Item>
        ))}

        <Sortable.Overlay className={classNames('rotate-1')}>
          {({ value }) => (
            <div
              className={classNames(
                'flex items-center',
                'rounded-lg border-2 border-primary/40',
                'bg-white px-3 py-2.5',
                'text-sm font-semibold text-zinc-900',
                'shadow-lg ring-2 ring-primary/20',
              )}
            >
              {resolveLabel(String(value))}
            </div>
          )}
        </Sortable.Overlay>
      </Sortable>
    </Demo.Preview>
  );
}

function PageSortableOverlayCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [items, setItems] = useState([
    { id: '1', label: 'Элемент 1' },
    { id: '2', label: 'Элемент 2' },
  ]);

  const resolveLabel = (id: string) =>
    items.find((item) => item.id === id)?.label ?? id;

  return (
    <Sortable
      value={items}
      getItemValue={(item) => item.id}
      onValueChange={setItems}
      hasPlaceholder
    >
      {items.map((item, index) => (
        <Sortable.Item key={index} value={item.id}>
          {item.label}
        </Sortable.Item>
      ))}

      <Sortable.Overlay className={classNames('rotate-1')}>
        {({ value }) => (
          <div className={classNames('rounded-lg border-2 px-3 py-2 shadow-lg')}>
            {resolveLabel(String(value))}
          </div>
        )}
      </Sortable.Overlay>
    </Sortable>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
