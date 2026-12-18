'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Action } from '@mosuk/ui/components/Action';

export default function PageActionAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>
        Animation
      </Typography>

      <Demo>
        <PageActionAnimationPreview />
        <PageActionAnimationCode />
      </Demo>
    </Section>
  );
}

function PageActionAnimationPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['none', 'shimmer'] as const).map((item, index) => (
        <Action
          key={index}
          animation={item}
          className={classNames(
            'button-8',
            'px-3',
            'action-fill-gray-100',
            'cursor-pointer',
          )}
        >
          {item}
        </Action>
      ))}
    </Demo.Preview>
  );
}

function PageActionAnimationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Action animation='none'>none</Action>
      <Action animation='shimmer'>shimmer</Action>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
