'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageToggleScrollConstants } from '@/app/components/Toggle/constants/PageToggleScroll.constant';
import classNames from 'classnames';
import { Toggle } from '@mosuk/ui/components/Toggle';
import { useState } from 'react';

export default function PageToggleScroll() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='scroll' className='scroll-mt-14'>Скролл</Typography>

      <Demo>
        <PageToggleScrollPreview />
        <PageToggleScrollCode />
      </Demo>
    </Section>
  );
}

function PageToggleScrollPreview() {
  // 0. Данные
  const items = PageToggleScrollConstants;

  // 1. Состояние
  const [value, setValue] = useState('home');

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('flex items-center', 'h-48', 'p-0')}>
      <Toggle
        variant='secondary'
        value={value}
        onChange={setValue}
        className={classNames('w-full')}
      >
        {items.map((item, index) => (
          <Toggle.Button key={index} value={item.value}>
            {item.name}
          </Toggle.Button>
        ))}

        <Toggle.Indicator />
      </Toggle>
    </Demo.Preview>
  );
}

function PageToggleScrollCode() {
  const code = `
export default function Example() {
  const items = [
    { value: 'home', name: 'Главная' },
    { value: 'catalog', name: 'Каталог' },
    { value: 'cart', name: 'Корзина' },
  ];

  const [value, setValue] = useState('home');

  return (
    <Toggle
      variant="secondary"
      value={value}
      onChange={setValue}
      className="w-full"
    >
      {items.map((item, index) => (
        <Toggle.Button key={index} value={item.value}>
          {item.name}
        </Toggle.Button>
      ))}
      <Toggle.Indicator />
    </Toggle>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
