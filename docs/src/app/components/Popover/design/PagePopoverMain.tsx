'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Popover } from '@mosuk/ui/components/Popover';

type PagePopoverMainProps = {
  code: string;
};

export default function PagePopoverMain(props: PagePopoverMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Popover</Typography>

      <Demo>
        <PagePopoverMainPreview />
        <PagePopoverMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PagePopoverMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48')}
    >
      <Popover>
        <Popover.Open as={Button} variant='secondary' size={8}>
          Открыть
        </Popover.Open>

        <Popover.Overview>
          <Popover.Overview.Popup
            className={classNames('flex flex-col', 'w-56', 'gap-1', 'p-3')}
          >
            <span className={classNames('text-sm', 'font-medium')}>
              Popover
            </span>
            <span className={classNames('text-sm', 'text-gray-500')}>
              Панель у триггера: меню, подсказка, короткий блок.
            </span>
          </Popover.Overview.Popup>
        </Popover.Overview>
      </Popover>
    </Demo.Preview>
  );
}

function PagePopoverMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
