'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { LayoutGrid, List, Table2 } from 'lucide-react';
import { Toggle } from '@mosuk/ui/components/Toggle';
import { useState } from 'react';

type PageToggleMainProps = {
  code: string;
};

export default function PageToggleMain(props: PageToggleMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Toggle</Typography>

      <Demo>
        <PageToggleMainPreview />
        <PageToggleMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageToggleMainPreview() {
  // 0. Данные
  const views = [
    { value: 'grid', icon: LayoutGrid, name: 'Сетка' },
    { value: 'list', icon: List, name: 'Список' },
    { value: 'table', icon: Table2, name: 'Таблица' },
  ];

  // 1. Состояние
  const [view, setView] = useState('grid');

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Toggle value={view} onChange={setView} variant='primary'>
        {views.map((item, index) => {
          const Icon = item.icon;

          return (
            <Toggle.Button key={index} value={item.value}>
              <Icon strokeWidth={1.5} />
              {item.name}
            </Toggle.Button>
          );
        })}

        <Toggle.Indicator />
      </Toggle>
    </Demo.Preview>
  );
}

function PageToggleMainCode({ code }: { code: string }) {
  return <Demo.Code language='tsx' code={code} />;
}
