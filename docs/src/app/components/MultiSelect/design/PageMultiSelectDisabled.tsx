'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageMultiSelectChipsRow from '@/app/components/MultiSelect/design/PageMultiSelectChipsRow';
import { PageMultiSelectCitiesConstants } from '@/app/components/MultiSelect/constants/PageMultiSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';

export default function PageMultiSelectDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageMultiSelectDisabledPreview />
        <PageMultiSelectDisabledCode />
      </Demo>
    </Section>
  );
}

function PageMultiSelectDisabledPreview() {
  // 0. Данные
  const cities = PageMultiSelectCitiesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-56', 'p-6')}
    >
      <div className={classNames('w-full', 'max-w-sm')}>
        <MultiSelect
          isDisabled
          defaultSelected={['msk']}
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
    </Demo.Preview>
  );
}

function PageMultiSelectDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <MultiSelect isDisabled defaultSelected={['msk']} placeholder='Города'>
      <MultiSelect.Open className={classNames('w-72')}>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            <ListBox.Item id='msk' textValue='Москва'>
              Москва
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
