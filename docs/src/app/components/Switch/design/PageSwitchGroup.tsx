'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageSwitchGroup() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='group' className='scroll-mt-14'>Group</Typography>

      <Demo>
        <PageSwitchGroupPreview />
        <PageSwitchGroupCode />
      </Demo>
    </Section>
  );
}

const VERTICAL = [
  { id: 'switch-group-mail', label: 'Почта' },
  { id: 'switch-group-push', label: 'Push' },
  { id: 'switch-group-sms', label: 'SMS' },
] as const;

const HORIZONTAL = [
  { id: 'switch-group-h-wifi', label: 'Wi-Fi' },
  { id: 'switch-group-h-bt', label: 'Bluetooth' },
] as const;

function PageSwitchGroupPreview() {
  // 0. Состояние
  const [vertical, setVertical] = useState([true, false, true]);
  const [horizontal, setHorizontal] = useState([true, false]);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-6', 'p-6')}>
      <div className={classNames('flex flex-col gap-3')}>
        <Typography
          variant='tertiary'
          type='p2'
          className={classNames('text-xs')}
        >
          vertical
        </Typography>

        <ul
          className={classNames(
            'flex flex-col gap-3',
            'm-0',
            'p-0',
            'list-none',
          )}
        >
          {VERTICAL.map((item, index) => (
            <li key={index}>
              <label
                htmlFor={item.id}
                className={classNames(
                  'flex items-center justify-between gap-4',
                  'w-full max-w-xs',
                  'cursor-pointer',
                )}
              >
                <span className={classNames('text-sm', 'font-light')}>
                  {item.label}
                </span>
                <Switch
                  id={item.id}
                  isSelected={vertical[index]}
                  onChange={(value) => {
                    setVertical((prev) =>
                      prev.map((entry, entryIndex) =>
                        entryIndex === index ? value : entry,
                      ),
                    );
                  }}
                >
                  <Switch.Thumb />
                </Switch>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <Separator />

      <div className={classNames('flex flex-col gap-3')}>
        <Typography
          variant='tertiary'
          type='p2'
          className={classNames('text-xs')}
        >
          horizontal
        </Typography>

        <ul
          className={classNames(
            'flex flex-wrap items-center gap-6',
            'm-0',
            'p-0',
            'list-none',
          )}
        >
          {HORIZONTAL.map((item, index) => (
            <li key={index}>
              <label
                htmlFor={item.id}
                className={classNames(
                  'flex items-center gap-3',
                  'cursor-pointer',
                )}
              >
                <Switch
                  id={item.id}
                  isSelected={horizontal[index]}
                  onChange={(value) => {
                    setHorizontal((prev) =>
                      prev.map((entry, entryIndex) =>
                        entryIndex === index ? value : entry,
                      ),
                    );
                  }}
                >
                  <Switch.Thumb />
                </Switch>
                <span className={classNames('text-sm', 'font-light')}>
                  {item.label}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </Demo.Preview>
  );
}

function PageSwitchGroupCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [mail, setMail] = useState(true);
  const [push, setPush] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);

  return (
    <>
      <ul className={classNames('flex flex-col gap-3')}>
        <li>
          <label
            htmlFor='mail'
            className={classNames(
              'flex items-center justify-between gap-4',
              'cursor-pointer',
            )}
          >
            <span>Почта</span>
            <Switch id='mail' isSelected={mail} onChange={setMail}>
              <Switch.Thumb />
            </Switch>
          </label>
        </li>
        <li>
          <label
            htmlFor='push'
            className={classNames(
              'flex items-center justify-between gap-4',
              'cursor-pointer',
            )}
          >
            <span>Push</span>
            <Switch id='push' isSelected={push} onChange={setPush}>
              <Switch.Thumb />
            </Switch>
          </label>
        </li>
      </ul>

      <ul className={classNames('flex flex-wrap items-center gap-6')}>
        <li>
          <label
            htmlFor='wifi'
            className={classNames('flex items-center gap-3', 'cursor-pointer')}
          >
            <Switch id='wifi' isSelected={wifi} onChange={setWifi}>
              <Switch.Thumb />
            </Switch>
            <span>Wi-Fi</span>
          </label>
        </li>
        <li>
          <label
            htmlFor='bluetooth'
            className={classNames('flex items-center gap-3', 'cursor-pointer')}
          >
            <Switch
              id='bluetooth'
              isSelected={bluetooth}
              onChange={setBluetooth}
            >
              <Switch.Thumb />
            </Switch>
            <span>Bluetooth</span>
          </label>
        </li>
      </ul>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
