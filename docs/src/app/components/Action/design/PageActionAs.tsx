'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Action } from '@mosuk/ui/components/Action';

export default function PageActionAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        As
      </Typography>

      <Demo>
        <PageActionAsPreview />
        <PageActionAsCode />
      </Demo>
    </Section>
  );
}

function PageActionAsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Action
        as='button'
        type='button'
        press='highlight'
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-primary-500',
          'text-white',
          'cursor-pointer',
        )}
      >
        as=button
      </Action>
    </Demo.Preview>
  );
}

function PageActionAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Action as='button' type='button' press='highlight'>
      as=button
    </Action>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
