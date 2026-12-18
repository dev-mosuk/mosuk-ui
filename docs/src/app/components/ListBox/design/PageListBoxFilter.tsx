'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { useState } from 'react';

export default function PageListBoxFilter() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='filter' className='scroll-mt-14'>Filter</Typography>

      <Demo>
        <PageListBoxFilterPreview />
        <PageListBoxFilterCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { id: 'draft', label: 'Черновик' },
  { id: 'published', label: 'Опубликован' },
  { id: 'archived', label: 'В архиве' },
] as const;

function PageListBoxFilterPreview() {
  // 0. Состояние
  const [query, setQuery] = useState('');

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3', 'p-6')}>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder='Фильтр…'
        className={classNames(
          'w-64',
          'px-3 py-2',
          'text-sm',
          'bg-white',
          'border border-gray-200 rounded-lg',
          'outline-none',
          'focus:border-primary-300',
        )}
      />

      <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
        {`matches по textValue`}
      </Typography>

      <ListBox
        defaultSelected={['published']}
        matches={({ textValue }) =>
          textValue.toLowerCase().includes(query.trim().toLowerCase())
        }
        empty={
          <Typography
            variant='tertiary'
            type='p2'
            className={classNames('text-sm', 'text-gray-400')}
          >
            Ничего не найдено
          </Typography>
        }
        className={classNames('w-64')}
      >
        {ITEMS.map((item, index) => (
          <ListBox.Item key={index} id={item.id} textValue={item.label}>
            {item.label}
            <ListBox.Item.Indicator />
          </ListBox.Item>
        ))}
      </ListBox>
    </Demo.Preview>
  );
}

function PageListBoxFilterCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [query, setQuery] = useState('');

  return (
    <>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder='Фильтр…'
      />

      <ListBox
        defaultSelected={['published']}
        matches={({ textValue }) =>
          textValue.toLowerCase().includes(query.trim().toLowerCase())
        }
        empty={<span>Ничего не найдено</span>}
        className={classNames('w-64')}
      >
        <ListBox.Item id='draft' textValue='Черновик'>
          Черновик
          <ListBox.Item.Indicator />
        </ListBox.Item>
        <ListBox.Item id='published' textValue='Опубликован'>
          Опубликован
          <ListBox.Item.Indicator />
        </ListBox.Item>
        <ListBox.Item id='archived' textValue='В архиве'>
          В архиве
          <ListBox.Item.Indicator />
        </ListBox.Item>
      </ListBox>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
