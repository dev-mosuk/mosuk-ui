'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Action } from '@mosuk/ui/components/Action';

export default function PageActionPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>
        Press
      </Typography>

      <Demo>
        <PageActionPressPreview />
        <PageActionPressCode />
      </Demo>
    </Section>
  );
}

function PageActionPressPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      {(['none', 'scale', 'highlight', 'ripple'] as const).map((item, index) => (
        <Action
          key={index}
          press={item}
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

function PageActionPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Action press='none'>none</Action>
      <Action press='scale'>scale</Action>
      <Action press='highlight'>highlight</Action>
      <Action press='ripple'>ripple</Action>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
