'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageKeyboardVariantConstants } from '@/app/components/Keyboard/constants/PageKeyboardVariant.constant';
import classNames from 'classnames';
import { Keyboard } from '@mosuk/ui/components/Keyboard';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageKeyboardVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageKeyboardVariantPreview />
        <PageKeyboardVariantCode />
      </Demo>
    </Section>
  );
}

function PageKeyboardVariantPreview() {
  // 0. Данные
  const variants = PageKeyboardVariantConstants;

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
                <Keyboard variant={item.variant}>
                  <Keyboard.Symbol keyValue='command' />
                  <Keyboard.Key>K</Keyboard.Key>
                </Keyboard>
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

function PageKeyboardVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Keyboard variant='primary'>
        <Keyboard.Symbol keyValue='command' />
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>
      <Keyboard variant='secondary'>
        <Keyboard.Symbol keyValue='command' />
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
