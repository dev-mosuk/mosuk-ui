'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function PageSelectDisabledOptions() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled-options' className='scroll-mt-14'>
        Disabled options
      </Typography>

      <Demo>
        <PageSelectDisabledOptionsPreview />
        <PageSelectDisabledOptionsCode />
      </Demo>
    </Section>
  );
}

function PageSelectDisabledOptionsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Select defaultSelected={['msk']} placeholder='Город' keepMounted>
        <Select.Open className={classNames('w-64')}>
          <Select.Input />
        </Select.Open>
        <Select.Overview>
          <Select.Overview.Popup className={classNames('p-2')}>
            <ListBox>
              <ListBox.Item id='msk'>Москва</ListBox.Item>
              <ListBox.Item id='spb' isDisabled>
                Санкт-Петербург
              </ListBox.Item>
              <ListBox.Item id='kzn'>Казань</ListBox.Item>
              <ListBox.Item id='nsk' isDisabled>
                Новосибирск
              </ListBox.Item>
            </ListBox>
          </Select.Overview.Popup>
        </Select.Overview>
      </Select>
    </Demo.Preview>
  );
}

function PageSelectDisabledOptionsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Select defaultSelected={['msk']} placeholder='Город' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk'>Москва</ListBox.Item>
            <ListBox.Item id='spb' isDisabled>
              Санкт-Петербург
            </ListBox.Item>
            <ListBox.Item id='kzn'>Казань</ListBox.Item>
            <ListBox.Item id='nsk' isDisabled>
              Новосибирск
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
