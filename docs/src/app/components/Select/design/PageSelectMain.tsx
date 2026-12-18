'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
  { id: 'kzn', label: 'Казань' },
];

type PageSelectMainProps = {
  code: string;
};

export default function PageSelectMain(props: PageSelectMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='select' className='scroll-mt-14'>
        Select
      </Typography>

      <Demo>
        <Demo.Preview
          className={classNames('flex items-center justify-center', 'h-48')}
        >
          <Select defaultSelected={['msk']} placeholder='Город' keepMounted>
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
        <Demo.Code language='tsx' code={props.code} />
      </Demo>
    </Section>
  );
}
