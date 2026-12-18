'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageKeyboardAsConstants } from '@/app/components/Keyboard/constants/PageKeyboardAs.constant';
import classNames from 'classnames';
import { Keyboard } from '@mosuk/ui/components/Keyboard';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageKeyboardAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        As
      </Typography>

      <Demo>
        <PageKeyboardAsPreview />
        <PageKeyboardAsCode />
      </Demo>
    </Section>
  );
}

function PageKeyboardAsPreview() {
  // 0. Данные
  const variants = PageKeyboardAsConstants;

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
          Тег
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
                <Keyboard as={item.as}>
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
                  {item.asHint}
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

function PageKeyboardAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Keyboard as='kbd'>
        <Keyboard.Symbol keyValue='command' />
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>
      <Keyboard as='span'>
        <Keyboard.Symbol keyValue='command' />
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
