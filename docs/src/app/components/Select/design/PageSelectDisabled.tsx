'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSelectCitiesConstants } from '@/app/components/Select/constants/PageSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function PageSelectDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageSelectDisabledPreview />
        <PageSelectDisabledCode />
      </Demo>
    </Section>
  );
}

function PageSelectDisabledPreview() {
  // 0. Данные
  const cities = PageSelectCitiesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Select
        isDisabled
        defaultSelected={['msk']}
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
    </Demo.Preview>
  );
}

function PageSelectDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Select
      isDisabled
      defaultSelected={['msk']}
      placeholder='Город'
      keepMounted
    >
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk'>Москва</ListBox.Item>
            <ListBox.Item id='spb'>Санкт-Петербург</ListBox.Item>
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
