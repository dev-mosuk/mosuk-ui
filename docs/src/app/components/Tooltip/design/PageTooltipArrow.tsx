'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Tooltip } from '@mosuk/ui/components/Tooltip';

export default function PageTooltipArrow() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='arrow' className='scroll-mt-14'>With Arrow</Typography>

      <Demo>
        <PageTooltipArrowPreview />
        <PageTooltipArrowCode />
      </Demo>
    </Section>
  );
}

function PageTooltipArrowPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Tooltip>
        <Tooltip.Open as={Button} variant='secondary' size={8}>
          Наведите
        </Tooltip.Open>
        <Tooltip.Content
          side='top'
          sideOffset={8}
          className={classNames('px-2 py-1', 'text-sm')}
        >
          Стрелка указывает на триггер
          <Tooltip.Content.Arrow />
        </Tooltip.Content>
      </Tooltip>
    </Demo.Preview>
  );
}

function PageTooltipArrowCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Tooltip>
      <Tooltip.Open as={Button} variant='secondary' size={8}>
        Наведите
      </Tooltip.Open>
      <Tooltip.Content
        side='top'
        sideOffset={8}
        className={classNames('px-2 py-1', 'text-sm')}
      >
        Стрелка указывает на триггер
        <Tooltip.Content.Arrow />
      </Tooltip.Content>
    </Tooltip>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
