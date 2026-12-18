'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageMultiSelectChipsRow from '@/app/components/MultiSelect/design/PageMultiSelectChipsRow';
import { PageMultiSelectCitiesConstants } from '@/app/components/MultiSelect/constants/PageMultiSelectCities.constant';
import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { X } from 'lucide-react';

type PageMultiSelectMainProps = {
  code: string;
};

export default function PageMultiSelectMain(props: PageMultiSelectMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        MultiSelect
      </Typography>

      <Demo>
        <PageMultiSelectMainPreview />
        <PageMultiSelectMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageMultiSelectMainPreview() {
  // 0. Данные
  const cities = PageMultiSelectCitiesConstants;

  // 1. Рендер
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

function PageMultiSelectMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
