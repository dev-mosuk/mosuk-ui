'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageKeyboardSymbolConstants } from '@/app/components/Keyboard/constants/PageKeyboardSymbol.constant';
import classNames from 'classnames';
import { Keyboard } from '@mosuk/ui/components/Keyboard';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageKeyboardSymbol() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='symbol' className='scroll-mt-14'>
        Symbol
      </Typography>

      <Demo>
        <PageKeyboardSymbolPreview />
        <PageKeyboardSymbolCode />
      </Demo>
    </Section>
  );
}

function PageKeyboardSymbolPreview() {
  // 0. Данные
  const symbols = PageKeyboardSymbolConstants;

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
          keyValue
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {symbols.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Keyboard>
                  <Keyboard.Symbol keyValue={item.keyValue} />
                </Keyboard>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.keyValue}
                </Typography>
              </div>
            </li>

            {index !== symbols.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageKeyboardSymbolCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Keyboard>
      <Keyboard.Symbol keyValue='command' />
      <Keyboard.Symbol keyValue='shift' />
      <Keyboard.Symbol keyValue='option' />
      <Keyboard.Symbol keyValue='enter' />
    </Keyboard>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
