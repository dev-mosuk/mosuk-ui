'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageMultiSelectChipsRow from '@/app/components/MultiSelect/design/PageMultiSelectChipsRow';
import { PageMultiSelectCitiesConstants } from '@/app/components/MultiSelect/constants/PageMultiSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { useState } from 'react';

export default function PageMultiSelectControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>
        Controlled
      </Typography>

      <Demo>
        <PageMultiSelectControlledPreview />
        <PageMultiSelectControlledCode />
      </Demo>
    </Section>
  );
}

function PageMultiSelectControlledPreview() {
  // 0. Данные
  const cities = PageMultiSelectCitiesConstants;
  const [selected, setSelected] = useState<string[]>(['msk']);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-3',
        'h-72',
        'p-6',
      )}
    >
      <div className={classNames('w-full', 'max-w-sm')}>
        <MultiSelect
          selected={selected}
          onSelectChange={setSelected}
          placeholder='Города'
          keepMounted
        >
          <MultiSelect.Open className={classNames('w-full')}>
            <MultiSelect.Input />
          </MultiSelect.Open>

          <PageMultiSelectChipsRow />

          <MultiSelect.Overview>
            <MultiSelect.Overview.Popup className={classNames('p-2')}>
              <ListBox>
                {cities.map((item, index) => (
                  <ListBox.Item key={index} id={item.id} textValue={item.label}>
                    {item.label}
                    <ListBox.Item.Indicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </MultiSelect.Overview.Popup>
          </MultiSelect.Overview>
        </MultiSelect>
      </div>

      <Typography variant='tertiary' type='p3'>
        selected: {selected.join(', ') || '[]'}
      </Typography>
    </Demo.Preview>
  );
}

function PageMultiSelectControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [selected, setSelected] = useState<string[]>(['msk']);

  return (
    <MultiSelect
      selected={selected}
      onSelectChange={setSelected}
      placeholder='Города'
      keepMounted
    >
      <MultiSelect.Open className={classNames('w-72')}>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk' textValue='Москва'>
              Москва
            </ListBox.Item>
            <ListBox.Item id='spb' textValue='Санкт-Петербург'>
              Санкт-Петербург
            </ListBox.Item>
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
