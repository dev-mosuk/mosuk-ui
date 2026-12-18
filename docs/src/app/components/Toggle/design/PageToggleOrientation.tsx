'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageToggleOrientationConstants } from '@/app/components/Toggle/constants/PageToggleOrientation.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Toggle } from '@mosuk/ui/components/Toggle';
import { Fragment, useState } from 'react';

export default function PageToggleOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>Ориентация</Typography>

      <Demo>
        <PageToggleOrientationPreview />
        <PageToggleOrientationCode />
      </Demo>
    </Section>
  );
}

function PageToggleOrientationPreview() {
  // 0. Данные
  const variants = PageToggleOrientationConstants;

  // 1. Состояние
  const [value, setValue] = useState('one');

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
          Ось
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Toggle
                  value={value}
                  onChange={setValue}
                  orientation={item.orientation}
                  variant='secondary'
                >
                  {item.labels.map((label, labelIndex) => (
                    <Toggle.Button key={labelIndex} value={label.value}>
                      {label.name}
                    </Toggle.Button>
                  ))}

                  <Toggle.Indicator />
                </Toggle>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.orientation}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageToggleOrientationCode() {
  const code = `
export default function Example() {
  const [value, setValue] = useState('one');

  return (
    <Toggle
      variant="secondary"
      value={value}
      onChange={setValue}
      orientation="horizontal"
    >
      <Toggle.Button value="one">Один</Toggle.Button>
      <Toggle.Button value="two">Два</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
