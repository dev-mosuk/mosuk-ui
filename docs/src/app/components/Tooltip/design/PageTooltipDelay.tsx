'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Tooltip } from '@mosuk/ui/components/Tooltip';

export default function PageTooltipDelay() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='delay' className='scroll-mt-14'>Delay</Typography>

      <Demo>
        <PageTooltipDelayPreview />
        <PageTooltipDelayCode />
      </Demo>
    </Section>
  );
}

function PageTooltipDelayPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-wrap items-center justify-center',
        'gap-4',
        'h-48',
      )}
    >
      <Tooltip>
        <Tooltip.Open as={Button} variant='secondary' size={8} delay={0}>
          delay=0
        </Tooltip.Open>
        <Tooltip.Content className={classNames('px-2 py-1', 'text-sm')}>
          Сразу
        </Tooltip.Content>
      </Tooltip>

      <Tooltip>
        <Tooltip.Open
          as={Button}
          variant='secondary'
          size={8}
          delay={500}
          closeDelay={200}
        >
          delay=500
        </Tooltip.Open>
        <Tooltip.Content className={classNames('px-2 py-1', 'text-sm')}>
          С задержкой
        </Tooltip.Content>
      </Tooltip>
    </Demo.Preview>
  );
}

function PageTooltipDelayCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Tooltip>
        <Tooltip.Open as={Button} variant='secondary' size={8} delay={0}>
          delay=0
        </Tooltip.Open>
        <Tooltip.Content className={classNames('px-2 py-1', 'text-sm')}>
          Сразу
        </Tooltip.Content>
      </Tooltip>

      <Tooltip>
        <Tooltip.Open
          as={Button}
          variant='secondary'
          size={8}
          delay={500}
          closeDelay={200}
        >
          delay=500
        </Tooltip.Open>
        <Tooltip.Content className={classNames('px-2 py-1', 'text-sm')}>
          С задержкой
        </Tooltip.Content>
      </Tooltip>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
