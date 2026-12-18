'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSwitchVariantConstants } from '@/app/components/Switch/constants/PageSwitchVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';
import { Fragment } from 'react/jsx-runtime';

export default function PageSwitchVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageSwitchVariantPreview />
        <PageSwitchVariantCode />
      </Demo>
    </Section>
  );
}

function PageSwitchVariantPreview() {
  // 0. Данные
  const variants = PageSwitchVariantConstants;
  const [selected, setSelected] = useState(true);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          variant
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
                <Switch
                  variant={item.variant}
                  isSelected={selected}
                  onChange={setSelected}
                  aria-label={item.variant}
                >
                  <Switch.Thumb />
                </Switch>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.variant}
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

function PageSwitchVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary', 'outline'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Switch
          key={index}
          variant={variant}
          defaultSelected
          aria-label={variant}
        >
          <Switch.Thumb />
        </Switch>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
