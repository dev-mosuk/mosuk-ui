'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Resizable } from '@mosuk/ui/layout/Resizable';

type PageResizableMainProps = {
  code: string;
};

export default function PageResizableMain(props: PageResizableMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='resizable' className='scroll-mt-14'>
        Resizable
      </Typography>

      <Demo>
        <PageResizableMainPreview />
        <PageResizableMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageResizableMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'h-56', 'p-2')}>
      <Resizable
        orientation='horizontal'
        className={classNames('h-full', 'w-full', 'rounded-md', 'border')}
      >
        <Resizable.Panel
          defaultSize={50}
          className={classNames('flex items-center justify-center', 'p-4')}
        >
          <Typography type='p2'>Left</Typography>
        </Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel
          className={classNames('flex items-center justify-center', 'p-4')}
        >
          <Typography type='p2'>Right</Typography>
        </Resizable.Panel>
      </Resizable>
    </Demo.Preview>
  );
}

function PageResizableMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
