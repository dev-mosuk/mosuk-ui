'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Resizable } from '@mosuk/ui/layout/Resizable';

export default function PageResizableDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageResizableDisabledPreview />
        <PageResizableDisabledCode />
      </Demo>
    </Section>
  );
}

function PageResizableDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'h-40', 'p-2')}>
      <Resizable
        isDisabled
        orientation='horizontal'
        className={classNames('h-full', 'w-full', 'rounded-md', 'border')}
      >
        <Resizable.Panel
          defaultSize={50}
          className={classNames('flex items-center justify-center', 'p-4')}
        >
          <Typography type='p2'>Locked</Typography>
        </Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel
          className={classNames('flex items-center justify-center', 'p-4')}
        >
          <Typography type='p2'>Panel</Typography>
        </Resizable.Panel>
      </Resizable>
    </Demo.Preview>
  );
}

function PageResizableDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Resizable isDisabled orientation='horizontal'>
      <Resizable.Panel defaultSize={50}>Locked</Resizable.Panel>
      <Resizable.Handle />
      <Resizable.Panel>Panel</Resizable.Panel>
    </Resizable>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
