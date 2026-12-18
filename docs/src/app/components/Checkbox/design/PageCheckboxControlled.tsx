'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { Separator } from '@mosuk/ui/components/Separator';
import { useState } from 'react';

export default function PageCheckboxControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageCheckboxControlledPreview />
        <PageCheckboxControlledCode />
      </Demo>
    </Section>
  );
}

function PageCheckboxControlledPreview() {
  // 0. Состояние
  const [checked, setChecked] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          режим
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        <li className={classNames('flex items-center justify-between gap-4')}>
          <div className={classNames('w-full')}>
            <label
              htmlFor='checkbox-default-checked'
              className={classNames(
                'flex items-center gap-2',
                'cursor-pointer',
                'select-none',
              )}
            >
              <Checkbox id='checkbox-default-checked' defaultSelected>
                <Checkbox.Indicator>
                  <Check strokeWidth={3} />
                </Checkbox.Indicator>
              </Checkbox>
              <span className={classNames('text-sm', 'font-light')}>
                defaultSelected
              </span>
            </label>
          </div>

          <div className={classNames('w-100')}>
            <Typography
              variant='tertiary'
              type='p2'
              className={classNames('text-xs')}
            >
              uncontrolled
            </Typography>
          </div>
        </li>

        <Separator />

        <li className={classNames('flex items-center justify-between gap-4')}>
          <div className={classNames('w-full')}>
            <label
              htmlFor='checkbox-controlled'
              className={classNames(
                'flex items-center gap-2',
                'cursor-pointer',
                'select-none',
              )}
            >
              <Checkbox
                id='checkbox-controlled'
                isSelected={checked}
                onChange={setChecked}
              >
                <Checkbox.Indicator>
                  <Check strokeWidth={3} />
                </Checkbox.Indicator>
              </Checkbox>
              <span className={classNames('text-sm', 'font-light')}>
                {checked ? 'Вкл' : 'Выкл'}
              </span>
            </label>
          </div>

          <div className={classNames('w-100')}>
            <Typography
              variant='tertiary'
              type='p2'
              className={classNames('text-xs')}
            >
              controlled
            </Typography>
          </div>
        </li>
      </ul>
    </Demo.Preview>
  );
}

function PageCheckboxControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [checked, setChecked] = useState(false);

  return (
    <>
      <label
        htmlFor='default'
        className={classNames('flex items-center gap-2', 'cursor-pointer')}
      >
        <Checkbox id='default' defaultSelected>
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
        <span>defaultSelected</span>
      </label>

      <label
        htmlFor='controlled'
        className={classNames('flex items-center gap-2', 'cursor-pointer')}
      >
        <Checkbox id='controlled' isSelected={checked} onChange={setChecked}>
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
        <span>{checked ? 'Вкл' : 'Выкл'}</span>
      </label>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
