'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Action } from '@mosuk/ui/components/Action';

type PageActionMainProps = {
  code: string;
};

export default function PageActionMain(props: PageActionMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Action
      </Typography>

      <Demo>
        <PageActionMainPreview />
        <PageActionMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageActionMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-wrap items-center', 'gap-3')}>
      <Action
        press='scale'
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-gray-100',
          'cursor-pointer',
        )}
      >
        Открыть карточку
      </Action>
    </Demo.Preview>
  );
}

function PageActionMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
