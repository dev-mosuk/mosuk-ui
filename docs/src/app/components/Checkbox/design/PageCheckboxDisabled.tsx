'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageCheckboxDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageCheckboxDisabledPreview />
        <PageCheckboxDisabledCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'Выкл', isSelected: false },
  { label: 'Вкл', isSelected: true },
] as const;

function PageCheckboxDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          isDisabled
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Checkbox
                  isSelected={item.isSelected}
                  isDisabled
                  aria-label={item.label}
                >
                  <Checkbox.Indicator>
                    <Check strokeWidth={3} />
                  </Checkbox.Indicator>
                </Checkbox>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.label}
                </Typography>
              </div>
            </li>

            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageCheckboxDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Checkbox isSelected={false} isDisabled aria-label='Выкл'>
        <Checkbox.Indicator>
          <Check strokeWidth={3} />
        </Checkbox.Indicator>
      </Checkbox>

      <Checkbox isSelected isDisabled aria-label='Вкл'>
        <Checkbox.Indicator>
          <Check strokeWidth={3} />
        </Checkbox.Indicator>
      </Checkbox>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
