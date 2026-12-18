'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Keyboard } from '@mosuk/ui/components/Keyboard';

type PageKeyboardMainProps = {
  code: string;
};

export default function PageKeyboardMain(props: PageKeyboardMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='keyboard' className='scroll-mt-14'>
        Keyboard
      </Typography>

      <Demo>
        <PageKeyboardMainPreview />
        <PageKeyboardMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageKeyboardMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Keyboard>
        <Keyboard.Symbol keyValue='command' />
        <Keyboard.Key>K</Keyboard.Key>
      </Keyboard>

      <Keyboard variant='secondary'>
        <Keyboard.Symbol keyValue='shift' />
        <Keyboard.Key>Enter</Keyboard.Key>
      </Keyboard>
    </Demo.Preview>
  );
}

function PageKeyboardMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
