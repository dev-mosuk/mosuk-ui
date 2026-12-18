'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Tooltip } from '@mosuk/ui/components/Tooltip';

export default function PageTooltipAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageTooltipAsPreview />
        <PageTooltipAsCode />
      </Demo>
    </Section>
  );
}

function PageTooltipAsPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Tooltip>
        <Tooltip.Open as={Button} variant='primary' size={8}>
          as=Button
        </Tooltip.Open>
        <Tooltip.Content
          variant='primary'
          side='bottom'
          className={classNames('px-3 py-2', 'text-sm')}
        >
          Open через as=Button
          <Tooltip.Content.Arrow />
        </Tooltip.Content>
      </Tooltip>
    </Demo.Preview>
  );
}

function PageTooltipAsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Tooltip>
      <Tooltip.Open as={Button} variant='primary' size={8}>
        as=Button
      </Tooltip.Open>
      <Tooltip.Content
        variant='primary'
        side='bottom'
        className={classNames('px-3 py-2', 'text-sm')}
      >
        Open через as=Button
        <Tooltip.Content.Arrow />
      </Tooltip.Content>
    </Tooltip>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
