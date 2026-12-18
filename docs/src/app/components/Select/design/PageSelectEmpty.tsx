'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSelectCitiesConstants } from '@/app/components/Select/constants/PageSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function PageSelectEmpty() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='empty' className='scroll-mt-14'>
        Empty
      </Typography>

      <Demo>
        <PageSelectEmptyPreview />
        <PageSelectEmptyCode />
      </Demo>
    </Section>
  );
}

function PageSelectEmptyPreview() {
  // 0. Данные
  const cities = PageSelectCitiesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Select
        mode='search'
        defaultQuery='zzz'
        defaultOpen
        placeholder='Город'
        keepMounted
      >
        <Select.Open className={classNames('w-64')}>
          <Select.Input />
        </Select.Open>
        <Select.Overview>
          <Select.Overview.Popup
            className={classNames('p-2')}
            empty='Ничего не найдено'
          >
            <ListBox>
              {cities.map((item, index) => (
                <ListBox.Item key={index} id={item.id} textValue={item.label}>
                  {item.label}
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Overview.Popup>
        </Select.Overview>
      </Select>
    </Demo.Preview>
  );
}

function PageSelectEmptyCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Select mode='search' placeholder='Город' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup
          className={classNames('p-2')}
          empty='Ничего не найдено'
        >
          <ListBox>
            <ListBox.Item id='msk' textValue='Москва'>
              Москва
            </ListBox.Item>
            <ListBox.Item id='spb' textValue='Санкт-Петербург'>
              Санкт-Петербург
            </ListBox.Item>
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
