'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSegmentDisabledConstants } from '@/app/components/Segment/constants/PageSegmentDisabled.constant';
import classNames from 'classnames';
import { Phone, Store, Truck } from 'lucide-react';
import { Segment } from '@mosuk/ui/components/Segment';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment, useState } from 'react';

export default function PageSegmentDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageSegmentDisabledPreview />
        <PageSegmentDisabledCode />
      </Demo>
    </Section>
  );
}

function PageSegmentDisabledPreview() {
  // 0. Данные
  const rows = PageSegmentDisabledConstants;
  const methods = [
    { value: 'pickup', icon: Store, name: 'Самовывоз' },
    { value: 'delivery', icon: Truck, name: 'Доставка' },
    { value: 'phone', icon: Phone, name: 'Телефон' },
  ];

  // 1. Состояние
  const [value, setValue] = useState('pickup');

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
                <Segment value={value} onChange={setValue} variant='secondary'>
                  {methods.map((item, itemIndex) => {
                    const Icon = item.icon;

                    return (
                      <Segment.Button
                        key={itemIndex}
                        value={item.value}
                        isDisabled={row.disabledValues.includes(item.value)}
                      >
                        <Icon strokeWidth={1.5} />
                        {item.name}
                      </Segment.Button>
                    );
                  })}

                  <Segment.Indicator />
                </Segment>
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

function PageSegmentDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState('pickup');

  return (
    <Segment variant="secondary" value={value} onChange={setValue}>
      <Segment.Button value="pickup">Самовывоз</Segment.Button>
      <Segment.Button value="delivery" isDisabled>
        Доставка
      </Segment.Button>
      <Segment.Button value="phone">Телефон</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
