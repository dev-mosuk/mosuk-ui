'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSegmentScrollConstants } from '@/app/components/Segment/constants/PageSegmentScroll.constant';
import classNames from 'classnames';
import { Segment } from '@mosuk/ui/components/Segment';
import { useState } from 'react';

export default function PageSegmentScroll() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='scroll' className='scroll-mt-14'>Скролл</Typography>

      <Demo>
        <PageSegmentScrollPreview />
        <PageSegmentScrollCode />
      </Demo>
    </Section>
  );
}

function PageSegmentScrollPreview() {
  // 0. Данные
  const items = PageSegmentScrollConstants;

  // 1. Состояние
  const [value, setValue] = useState('home');

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('flex items-center', 'h-48', 'p-0')}>
      <Segment
        variant='secondary'
        value={value}
        onChange={setValue}
        className={classNames('w-full')}
      >
        {items.map((item, index) => (
          <Segment.Button key={index} value={item.value}>
            {item.name}
          </Segment.Button>
        ))}

        <Segment.Indicator />
      </Segment>
    </Demo.Preview>
  );
}

function PageSegmentScrollCode() {
  const code = `
export default function Example() {
  const items = [
    { value: 'home', name: 'Главная' },
    { value: 'catalog', name: 'Каталог' },
    { value: 'cart', name: 'Корзина' },
  ];

  const [value, setValue] = useState('home');

  return (
    <Segment
      variant="secondary"
      value={value}
      onChange={setValue}
      className="w-full"
    >
      {items.map((item, index) => (
        <Segment.Button key={index} value={item.value}>
          {item.name}
        </Segment.Button>
      ))}
      <Segment.Indicator />
    </Segment>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
