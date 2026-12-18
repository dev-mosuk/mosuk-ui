'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';

type PageSwitchMainProps = {
  code: string;
};

export default function PageSwitchMain(props: PageSwitchMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Switch</Typography>

      <Demo>
        <PageSwitchMainPreview />
        <PageSwitchMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSwitchMainPreview() {
  // 0. Состояние
  const [airplane, setAirplane] = useState(true);
  const [wifi, setWifi] = useState(true);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <div className={classNames('flex flex-col gap-3', 'w-full max-w-80')}>
        <Separator />

        <label
          htmlFor='switch-main-airplane'
          className={classNames(
            'w-full',
            'flex items-center justify-between gap-4',
            'cursor-pointer',
          )}
        >
          <span className={classNames('text-sm', 'font-light', 'select-none')}>
            Авиарежим
          </span>

          <Switch
            id='switch-main-airplane'
            isSelected={airplane}
            onChange={setAirplane}
          >
            <Switch.Thumb />
          </Switch>
        </label>

        <Separator />

        <label
          htmlFor='switch-main-wifi'
          className={classNames(
            'w-full',
            'flex items-center justify-between gap-4',
            'cursor-pointer',
          )}
        >
          <span className={classNames('text-sm', 'font-light', 'select-none')}>
            Wi-Fi
          </span>

          <Switch id='switch-main-wifi' isSelected={wifi} onChange={setWifi}>
            <Switch.Thumb />
          </Switch>
        </label>

        <Separator />
      </div>
    </Demo.Preview>
  );
}

function PageSwitchMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
