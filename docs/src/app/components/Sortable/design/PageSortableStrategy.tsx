'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSortableItemsConstants } from '@/app/components/Sortable/constants/PageSortableItems.constant';
import classNames from 'classnames';
import { Sortable } from '@mosuk/ui/components/Sortable';
import { useCallback, useState } from 'react';

export default function PageSortableStrategy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='strategy' className='scroll-mt-14'>
        Strategy
      </Typography>

      <Demo>
        <PageSortableStrategyPreview />
        <PageSortableStrategyCode />
      </Demo>
    </Section>
  );
}

function PageSortableStrategyPreview() {
  // 0. Состояние
  const [items, setItems] = useState(
    PageSortableItemsConstants,
  );

  // 1. Обработчики
  const getItemValue = useCallback(
    (item: (typeof items)[number]) => item.id,
    [],
  );

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-64', 'p-4')}
    >
      <Sortable
        value={items}
        getItemValue={getItemValue}
        onValueChange={setItems}
        strategy={Sortable.ENUMS.Strategy.Horizontal}
        className={classNames('flex flex-row flex-wrap gap-2', 'w-full')}
      >
        {items.map((item, index) => (
          <Sortable.Item
            key={index}
            value={item.id}
            className={classNames(
              'rounded-lg border border-zinc-200',
              'bg-white px-3 py-2',
              'text-sm font-medium text-zinc-800',
              'shadow-sm',
            )}
          >
            {item.label}
          </Sortable.Item>
        ))}
      </Sortable>
    </Demo.Preview>
  );
}

function PageSortableStrategyCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [items, setItems] = useState([
    { id: 'a', label: 'Дизайн' },
    { id: 'b', label: 'Верстка' },
    { id: 'c', label: 'Тесты' },
  ]);

  return (
    <Sortable
      value={items}
      getItemValue={(item) => item.id}
      onValueChange={setItems}
      strategy={Sortable.ENUMS.Strategy.Horizontal}
      className={classNames('flex flex-row flex-wrap gap-2')}
    >
      {items.map((item, index) => (
        <Sortable.Item key={index} value={item.id}>
          {item.label}
        </Sortable.Item>
      ))}
    </Sortable>
  );
}

// Sortable.ENUMS.Strategy: vertical | horizontal | grid (default - vertical)`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
