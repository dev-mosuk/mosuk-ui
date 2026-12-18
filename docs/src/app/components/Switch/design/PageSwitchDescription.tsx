'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';

export default function PageSwitchDescription() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='description' className='scroll-mt-14'>With Description</Typography>

      <Demo>
        <PageSwitchDescriptionPreview />
        <PageSwitchDescriptionCode />
      </Demo>
    </Section>
  );
}

function PageSwitchDescriptionPreview() {
  // 0. Состояние
  const [enabled, setEnabled] = useState(true);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <label
        htmlFor='switch-description-notifications'
        className={classNames(
          'flex items-start justify-between gap-4',
          'w-full max-w-md',
          'cursor-pointer',
        )}
      >
        <div className={classNames('flex flex-col', 'min-w-0', 'gap-1')}>
          <span className={classNames('text-sm', 'font-medium', 'select-none')}>
            Уведомления
          </span>
          <span
            className={classNames(
              'text-sm',
              'text-gray-500',
              'font-light',
              'select-none',
            )}
          >
            Письма о заказах, статусе доставки и акциях.
          </span>
        </div>

        <Switch
          id='switch-description-notifications'
          isSelected={enabled}
          onChange={setEnabled}
        >
          <Switch.Thumb />
        </Switch>
      </label>
    </Demo.Preview>
  );
}

function PageSwitchDescriptionCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [enabled, setEnabled] = useState(true);

  return (
    <label
      htmlFor='notifications'
      className={classNames(
        'flex items-start justify-between gap-4',
        'w-full max-w-md',
        'cursor-pointer',
      )}
    >
      <div className={classNames('flex flex-col', 'gap-1')}>
        <span className={classNames('text-sm', 'font-medium')}>
          Уведомления
        </span>
        <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
          Письма о заказах, статусе доставки и акциях.
        </span>
      </div>

      <Switch id='notifications' isSelected={enabled} onChange={setEnabled}>
        <Switch.Thumb />
      </Switch>
    </label>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
