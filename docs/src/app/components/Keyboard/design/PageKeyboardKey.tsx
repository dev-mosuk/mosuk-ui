'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export default function PageKeyboardKey() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='key' className='scroll-mt-14'>
        Key
      </Typography>

      <Demo>
        <PageKeyboardKeyPreview />
        <PageKeyboardKeyCode />
      </Demo>
    </Section>
  );
}

function PageKeyboardKeyPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Keyboard>
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>
      <Keyboard>
        <Keyboard.Key>/</Keyboard.Key>
      </Keyboard>
      <Keyboard>
        <Keyboard.Key>?</Keyboard.Key>
      </Keyboard>
    </Demo.Preview>
  );
}

function PageKeyboardKeyCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Keyboard>
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>
      <Keyboard>
        <Keyboard.Key>/</Keyboard.Key>
      </Keyboard>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
