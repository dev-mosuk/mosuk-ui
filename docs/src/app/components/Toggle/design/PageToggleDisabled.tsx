'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageToggleDisabledConstants } from '@/app/components/Toggle/constants/PageToggleDisabled.constant';
import classNames from 'classnames';
import { LayoutGrid, List, Table2 } from 'lucide-react';
import { Separator } from '@mosuk/ui/components/Separator';
import { Toggle } from '@mosuk/ui/components/Toggle';
import { Fragment, useState } from 'react';

export default function PageToggleDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageToggleDisabledPreview />
        <PageToggleDisabledCode />
      </Demo>
    </Section>
  );
}

function PageToggleDisabledPreview() {
  // 0. Данные
  const rows = PageToggleDisabledConstants;
  const views = [
    { value: 'grid', icon: LayoutGrid, name: 'Сетка' },
    { value: 'list', icon: List, name: 'Список' },
    { value: 'table', icon: Table2, name: 'Таблица' },
  ];

  // 1. Состояние
  const [value, setValue] = useState('grid');

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          Сценарий
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {rows.map((row, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Toggle value={value} onChange={setValue} variant='secondary'>
                  {views.map((item, itemIndex) => {
                    const Icon = item.icon;

                    return (
                      <Toggle.Button
                        key={itemIndex}
                        value={item.value}
                        isDisabled={row.disabledValues.includes(item.value)}
                      >
                        <Icon strokeWidth={1.5} />
                        {item.name}
                      </Toggle.Button>
                    );
                  })}

                  <Toggle.Indicator />
                </Toggle>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {row.name}
                </Typography>
              </div>
            </li>

            {index !== rows.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageToggleDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState('grid');

  return (
    <Toggle variant="secondary" value={value} onChange={setValue}>
      <Toggle.Button value="grid">Сетка</Toggle.Button>
      <Toggle.Button value="list" isDisabled>
        Список
      </Toggle.Button>
      <Toggle.Button value="table">Таблица</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
