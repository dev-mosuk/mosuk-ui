'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSortableItemsConstants } from '@/app/components/Sortable/constants/PageSortableItems.constant';
import classNames from 'classnames';
import { Sortable } from '@mosuk/ui/components/Sortable';
import { useCallback, useState } from 'react';

type PageSortableMainProps = {
  code: string;
};

export default function PageSortableMain(props: PageSortableMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='sortable' className='scroll-mt-14'>
        Sortable
      </Typography>

      <Demo>
        <PageSortableMainPreview />
        <PageSortableMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSortableMainPreview() {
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

        <Sortable.Overlay>
          {({ value }) => (
            <div
              className={classNames(
                'flex items-center',
                'rounded-lg border border-zinc-300',
                'bg-white px-3 py-2.5',
                'text-sm font-medium text-zinc-800',
                'shadow-md',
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

function PageSortableMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
