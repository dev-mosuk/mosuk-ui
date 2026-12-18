'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check, Minus } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { useState } from 'react';

export default function PageCheckboxIndeterminate() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='indeterminate' className='scroll-mt-14'>Indeterminate</Typography>

      <Demo>
        <PageCheckboxIndeterminatePreview />
        <PageCheckboxIndeterminateCode />
      </Demo>
    </Section>
  );
}

function PageCheckboxIndeterminatePreview() {
  // 0. Состояние
  const [items, setItems] = useState([true, false, true]);

  // 1. Данные
  const checkedCount = items.filter(Boolean).length;
  const isIndeterminate = checkedCount > 0 && checkedCount < items.length;
  const isAllChecked = checkedCount === items.length;

  // 2. Обработчики
  const onParentChange = (isSelected: boolean) => {
    setItems(items.map(() => isSelected));
  };

  const onItemChange = (index: number, isSelected: boolean) => {
    setItems((prev) =>
      prev.map((entry, entryIndex) =>
        entryIndex === index ? isSelected : entry,
      ),
    );
  };

  // 3. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <div className={classNames('flex flex-col gap-3', 'w-full max-w-xs')}>
        <label
          htmlFor='checkbox-indeterminate-all'
          className={classNames(
            'flex items-center gap-2',
            'cursor-pointer',
            'select-none',
          )}
        >
          <Checkbox
            id='checkbox-indeterminate-all'
            isSelected={isAllChecked}
            isIndeterminate={isIndeterminate}
            onChange={onParentChange}
          >
            <Checkbox.Indicator>
              {isIndeterminate ? (
                <Minus strokeWidth={3} />
              ) : (
                <Check strokeWidth={3} />
              )}
            </Checkbox.Indicator>
          </Checkbox>
          <span className={classNames('text-sm', 'font-medium')}>Все</span>
        </label>

        <ul
          className={classNames(
            'flex flex-col gap-2',
            'm-0',
            'p-0',
            'list-none',
            'pl-6',
          )}
        >
          {items.map((item, index) => (
            <li key={index}>
              <label
                htmlFor={`checkbox-indeterminate-${index}`}
                className={classNames(
                  'flex items-center gap-2',
                  'cursor-pointer',
                  'select-none',
                )}
              >
                <Checkbox
                  id={`checkbox-indeterminate-${index}`}
                  isSelected={item}
                  onChange={(isSelected) => onItemChange(index, isSelected)}
                >
                  <Checkbox.Indicator>
                    <Check strokeWidth={3} />
                  </Checkbox.Indicator>
                </Checkbox>
                <span className={classNames('text-sm', 'font-light')}>
                  {`Пункт ${index + 1}`}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </Demo.Preview>
  );
}

function PageCheckboxIndeterminateCode() {
  // 0. Данные
  const code = `

export default function Example() {
  const [items, setItems] = useState([true, false, true]);
  const checkedCount = items.filter(Boolean).length;
  const isIndeterminate = checkedCount > 0 && checkedCount < items.length;
  const isAllChecked = checkedCount === items.length;

  return (
    <>
      <Checkbox
        isSelected={isAllChecked}
        isIndeterminate={isIndeterminate}
        onChange={(isSelected) => setItems(items.map(() => isSelected))}
      >
        <Checkbox.Indicator>
          {isIndeterminate ? (
            <Minus strokeWidth={3} />
          ) : (
            <Check strokeWidth={3} />
          )}
        </Checkbox.Indicator>
      </Checkbox>

      {items.map((item, index) => (
        <Checkbox
          key={index}
          isSelected={item}
          onChange={(isSelected) => {
            setItems((prev) =>
              prev.map((entry, entryIndex) =>
                entryIndex === index ? isSelected : entry,
              ),
            );
          }}
        >
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
