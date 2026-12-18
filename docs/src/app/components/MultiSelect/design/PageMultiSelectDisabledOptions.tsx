'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageMultiSelectChipsRow from '@/app/components/MultiSelect/design/PageMultiSelectChipsRow';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';

export default function PageMultiSelectDisabledOptions() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled-options' className='scroll-mt-14'>
        Disabled options
      </Typography>

      <Demo>
        <PageMultiSelectDisabledOptionsPreview />
        <PageMultiSelectDisabledOptionsCode />
      </Demo>
    </Section>
  );
}

function PageMultiSelectDisabledOptionsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex items-start justify-center',
        'h-64',
        'pt-10',
        'px-6',
      )}
    >
      <div className={classNames('w-full', 'max-w-sm')}>
        <MultiSelect defaultSelected={['msk']} placeholder='Города' keepMounted>
          <MultiSelect.Open className={classNames('w-full')}>
            <MultiSelect.Input />
          </MultiSelect.Open>

          <PageMultiSelectChipsRow />

          <MultiSelect.Overview>
            <MultiSelect.Overview.Popup className={classNames('p-2')}>
              <ListBox>
                <ListBox.Item id='msk' textValue='Москва'>
                  Москва
                  <ListBox.Item.Indicator />
                </ListBox.Item>
                <ListBox.Item id='spb' textValue='Санкт-Петербург' isDisabled>
                  Санкт-Петербург
                  <ListBox.Item.Indicator />
                </ListBox.Item>
                <ListBox.Item id='kzn' textValue='Казань'>
                  Казань
                  <ListBox.Item.Indicator />
                </ListBox.Item>
                <ListBox.Item id='nsk' textValue='Новосибирск' isDisabled>
                  Новосибирск
                  <ListBox.Item.Indicator />
                </ListBox.Item>
              </ListBox>
            </MultiSelect.Overview.Popup>
          </MultiSelect.Overview>
        </MultiSelect>
      </div>
    </Demo.Preview>
  );
}

function PageMultiSelectDisabledOptionsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <MultiSelect defaultSelected={['msk']} placeholder='Города' keepMounted>
      <MultiSelect.Open className={classNames('w-72')}>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk' textValue='Москва'>
              Москва
            </ListBox.Item>
            <ListBox.Item id='spb' textValue='Санкт-Петербург' isDisabled>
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
