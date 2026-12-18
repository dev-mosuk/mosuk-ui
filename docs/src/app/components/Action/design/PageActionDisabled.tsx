'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Action } from '@mosuk/ui/components/Action';

export default function PageActionDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageActionDisabledPreview />
        <PageActionDisabledCode />
      </Demo>
    </Section>
  );
}

function PageActionDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Action
        isDisabled
        className={classNames('button-8', 'px-3', 'action-fill-gray-100')}
      >
        isDisabled
      </Action>
    </Demo.Preview>
  );
}

function PageActionDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return <Action isDisabled>isDisabled</Action>;
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
