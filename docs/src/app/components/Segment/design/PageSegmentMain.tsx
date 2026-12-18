'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Phone, Store, Truck } from 'lucide-react';
import { Segment } from '@mosuk/ui/components/Segment';
import { useState } from 'react';

type PageSegmentMainProps = {
  code: string;
};

export default function PageSegmentMain(props: PageSegmentMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Segment</Typography>

      <Demo>
        <PageSegmentMainPreview />
        <PageSegmentMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSegmentMainPreview() {
  // 0. Данные
  const methods = [
    { value: 'pickup', icon: Store, name: 'Самовывоз' },
    { value: 'delivery', icon: Truck, name: 'Доставка' },
    { value: 'phone', icon: Phone, name: 'Обсудить по телефону' },
  ];

  // 1. Состояние
  const [method, setMethod] = useState('pickup');

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Segment value={method} onChange={setMethod} variant='secondary'>
        {methods.map((item, index) => {
          const Icon = item.icon;

          return (
            <Segment.Button key={index} value={item.value}>
              <Icon strokeWidth={1.5} />
              {item.name}
            </Segment.Button>
          );
        })}

        <Segment.Indicator />
      </Segment>
    </Demo.Preview>
  );
}

function PageSegmentMainCode({ code }: { code: string }) {
  return <Demo.Code language='tsx' code={code} />;
}
