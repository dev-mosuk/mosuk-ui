'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSelectCitiesConstants } from '@/app/components/Select/constants/PageSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function PageSelectMultiple() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='multiple' className='scroll-mt-14'>
        Multiple
      </Typography>

      <Demo>
        <PageSelectMultiplePreview />
        <PageSelectMultipleCode />
      </Demo>
    </Section>
  );
}

function PageSelectMultiplePreview() {
  // 0. Данные
  const cities = PageSelectCitiesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Select
        isMultiple
        defaultSelected={['msk', 'kzn']}
        placeholder='Несколько городов'
        keepMounted
      >
        <Select.Open className={classNames('w-72')}>
          <Select.Input />
        </Select.Open>
        <Select.Overview>
          <Select.Overview.Popup className={classNames('p-2')}>
            <ListBox>
              {cities.map((item, index) => (
                <ListBox.Item key={index} id={item.id}>
                  {item.label}
                  <ListBox.Item.Indicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Overview.Popup>
        </Select.Overview>
      </Select>
    </Demo.Preview>
  );
}

function PageSelectMultipleCode() {
  // 0. Данные
  const code = `
const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
  { id: 'kzn', label: 'Казань' },
];

export function Example() {
  return (
    <Select
      isMultiple
      defaultSelected={['msk', 'kzn']}
      placeholder='Несколько городов'
      keepMounted
    >
      <Select.Open className={classNames('w-72')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            {cities.map((item, index) => (
              <ListBox.Item key={index} id={item.id}>
                {item.label}
                <ListBox.Item.Indicator />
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
