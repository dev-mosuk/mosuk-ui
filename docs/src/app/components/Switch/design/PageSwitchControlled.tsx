'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';

export default function PageSwitchControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageSwitchControlledPreview />
        <PageSwitchControlledCode />
      </Demo>
    </Section>
  );
}

function PageSwitchControlledPreview() {
  // 0. Состояние
  const [selected, setSelected] = useState(false);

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
              htmlFor='switch-default-selected'
              className={classNames(
                'flex items-center gap-3',
                'cursor-pointer',
              )}
            >
              <Switch id='switch-default-selected' defaultSelected>
                <Switch.Thumb />
              </Switch>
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
              htmlFor='switch-controlled'
              className={classNames(
                'flex items-center gap-3',
                'cursor-pointer',
              )}
            >
              <Switch
                id='switch-controlled'
                isSelected={selected}
                onChange={setSelected}
              >
                <Switch.Thumb />
              </Switch>
              <span className={classNames('text-sm', 'font-light')}>
                {selected ? 'Вкл' : 'Выкл'}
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

function PageSwitchControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [selected, setSelected] = useState(false);

  return (
    <>
      <label
        htmlFor='default'
        className={classNames('flex items-center gap-3', 'cursor-pointer')}
      >
        <Switch id='default' defaultSelected>
          <Switch.Thumb />
        </Switch>
        <span className={classNames('text-sm', 'font-light')}>
          defaultSelected
        </span>
      </label>

      <label
        htmlFor='controlled'
        className={classNames('flex items-center gap-3', 'cursor-pointer')}
      >
        <Switch id='controlled' isSelected={selected} onChange={setSelected}>
          <Switch.Thumb />
        </Switch>
        <span className={classNames('text-sm', 'font-light')}>
          {selected ? 'Вкл' : 'Выкл'}
        </span>
      </label>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
