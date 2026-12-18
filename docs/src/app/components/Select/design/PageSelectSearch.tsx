'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSelectCitiesConstants } from '@/app/components/Select/constants/PageSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function PageSelectSearch() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='search' className='scroll-mt-14'>
        Search
      </Typography>

      <Demo>
        <PageSelectSearchPreview />
        <PageSelectSearchCode />
      </Demo>
    </Section>
  );
}

function PageSelectSearchPreview() {
  // 0. Данные
  const cities = PageSelectCitiesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Select mode='search' placeholder='Город' keepMounted>
        <Select.Open className={classNames('w-64')}>
          <Select.Input />
        </Select.Open>
        <Select.Overview>
          <Select.Overview.Popup className={classNames('p-2')}>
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

function PageSelectSearchCode() {
  // 0. Данные
  const code = `
const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
  { id: 'kzn', label: 'Казань' },
];

export default function Example() {
  return (
    <Select mode='search' placeholder='Город' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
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
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
