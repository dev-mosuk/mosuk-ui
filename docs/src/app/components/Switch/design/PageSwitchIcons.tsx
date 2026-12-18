'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check, Moon, Sun, X } from 'lucide-react';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';

export default function PageSwitchIcons() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='icons' className='scroll-mt-14'>With Icons</Typography>

      <Demo>
        <PageSwitchIconsPreview />
        <PageSwitchIconsCode />
      </Demo>
    </Section>
  );
}

function PageSwitchIconsPreview() {
  // 0. Состояние
  const [checkOn, setCheckOn] = useState(true);
  const [themeOn, setThemeOn] = useState(false);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-wrap items-center justify-center',
        'gap-8',
        'h-48',
        'p-6',
      )}
    >
      <Switch
        size={7}
        isSelected={checkOn}
        onChange={setCheckOn}
        aria-label='Подтверждение'
      >
        <Switch.Thumb>
          {checkOn ? <Check strokeWidth={2.5} /> : <X strokeWidth={2.5} />}
        </Switch.Thumb>
      </Switch>

      <Switch
        size={7}
        isSelected={themeOn}
        onChange={setThemeOn}
        aria-label='Тема'
      >
        <Switch.Thumb>
          {themeOn ? <Sun strokeWidth={2.5} /> : <Moon strokeWidth={2.5} />}
        </Switch.Thumb>
      </Switch>
    </Demo.Preview>
  );
}

function PageSwitchIconsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [checkOn, setCheckOn] = useState(true);
  const [themeOn, setThemeOn] = useState(false);

  return (
    <>
      <Switch
        size={7}
        isSelected={checkOn}
        onChange={setCheckOn}
        aria-label='Подтверждение'
      >
        <Switch.Thumb>
          {checkOn ? <Check strokeWidth={2.5} /> : <X strokeWidth={2.5} />}
        </Switch.Thumb>
      </Switch>

      <Switch
        size={7}
        isSelected={themeOn}
        onChange={setThemeOn}
        aria-label='Тема'
      >
        <Switch.Thumb>
          {themeOn ? <Sun strokeWidth={2.5} /> : <Moon strokeWidth={2.5} />}
        </Switch.Thumb>
      </Switch>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
