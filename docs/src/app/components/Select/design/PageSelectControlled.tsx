'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSelectCitiesConstants } from '@/app/components/Select/constants/PageSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';
import { useState } from 'react';

export default function PageSelectControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>
        Controlled
      </Typography>

      <Demo>
        <PageSelectControlledPreview />
        <PageSelectControlledCode />
      </Demo>
    </Section>
  );
}

function PageSelectControlledPreview() {
  // 0. Данные
  const cities = PageSelectCitiesConstants;
  const [selected, setSelected] = useState<string[]>(['msk']);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'h-56',
        'p-6',
      )}
    >
      <Select
        selected={selected}
        onSelectChange={setSelected}
        placeholder='Город'
        keepMounted
      >
        <Select.Open className={classNames('w-64')}>
          <Select.Input />
        </Select.Open>
        <Select.Overview>
          <Select.Overview.Popup className={classNames('p-2')}>
            <ListBox>
              {cities.map((item, index) => (
                <ListBox.Item key={index} id={item.id}>
                  {item.label}
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Overview.Popup>
        </Select.Overview>
      </Select>

      <Typography variant='tertiary' type='p3'>
        selected: {selected.join(', ') || '[]'}
      </Typography>
    </Demo.Preview>
  );
}

function PageSelectControlledCode() {
  // 0. Данные
  const code = `
const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
  { id: 'kzn', label: 'Казань' },
];

export function Example() {
  const [selected, setSelected] = useState(['msk']);

  return (
    <Select
      selected={selected}
      onSelectChange={setSelected}
      placeholder='Город'
      keepMounted
    >
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            {cities.map((item, index) => (
              <ListBox.Item key={index} id={item.id}>
                {item.label}
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
