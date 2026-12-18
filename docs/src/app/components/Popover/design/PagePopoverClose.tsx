'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Popover } from '@mosuk/ui/components/Popover';

export default function PagePopoverClose() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='close' className='scroll-mt-14'>Close</Typography>

      <Demo>
        <PagePopoverClosePreview />
        <PagePopoverCloseCode />
      </Demo>
    </Section>
  );
}

function PagePopoverClosePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Popover>
        <Popover.Open as={Button} variant='secondary' size={8}>
          Открыть
        </Popover.Open>

        <Popover.Overview sideOffset={8}>
          <Popover.Overview.Popup
            className={classNames('flex flex-col', 'w-52', 'gap-2', 'p-3')}
          >
            <span className={classNames('text-sm')}>
              Закройте панель через Close.
            </span>
            <Popover.Close as={Button} variant='primary' size={8}>
              Закрыть
            </Popover.Close>
          </Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>
    </Demo.Preview>
  );
}

function PagePopoverCloseCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Popover>
      <Popover.Open as={Button} variant='secondary' size={8}>
        Открыть
      </Popover.Open>

      <Popover.Overview sideOffset={8}>
        <Popover.Overview.Popup
          className={classNames('flex flex-col', 'w-52', 'gap-2', 'p-3')}
        >
          <span className={classNames('text-sm')}>
            Закройте панель через Close.
          </span>
          <Popover.Close as={Button} variant='primary' size={8}>
            Закрыть
          </Popover.Close>
        </Popover.Overview.Popup>
      </Popover.Overview>
    </Popover>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
