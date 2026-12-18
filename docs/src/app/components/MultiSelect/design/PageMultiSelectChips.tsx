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

export default function PageMultiSelectChips() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='chips' className='scroll-mt-14'>
        Chips
      </Typography>

      <Demo>
        <PageMultiSelectChipsPreview />
        <PageMultiSelectChipsCode />
      </Demo>
    </Section>
  );
}

function PageMultiSelectChipsPreview() {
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
        <MultiSelect
          defaultSelected={['msk', 'spb']}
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

function PageMultiSelectChipsCode() {
  // 0. Данные
  const code = `
function ChipsRow() {
  const { selected, labels } = useMultiSelect();

  return (
    <MultiSelect.Chips>
      {selected.map((id, index) => (
        <MultiSelect.Chips.Chip key={index} value={id}>
          {labels[id] ?? id}
          <X strokeWidth={2} />
        </MultiSelect.Chips.Chip>
      ))}
    </MultiSelect.Chips>
  );
}

// Клик по Chip вызывает removeSelected(value).
// Backspace на пустом Input удаляет последний selected.`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
