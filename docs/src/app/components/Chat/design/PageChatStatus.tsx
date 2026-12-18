'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Chat } from '@mosuk/ui/components/Chat';

export default function PageChatStatus() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='status' className='scroll-mt-14'>
        Status
      </Typography>

      <Demo>
        <PageChatStatusPreview />
        <PageChatStatusCode />
      </Demo>
    </Section>
  );
}

function PageChatStatusPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-64', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-52')}>
        <Chat.Viewport>
          <Chat.Viewport.Message
            side='end'
            time='10:01'
            status={Chat.Viewport.Message.ENUMS.Status.Send}
          >
            Отправлено
          </Chat.Viewport.Message>
          <Chat.Viewport.Message
            side='end'
            time='10:02'
            status={Chat.Viewport.Message.ENUMS.Status.Read}
          >
            Прочитано
          </Chat.Viewport.Message>
        </Chat.Viewport>
      </Chat>
    </Demo.Preview>
  );
}

function PageChatStatusCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Chat>
      <Chat.Viewport>
        <Chat.Viewport.Message
          side='end'
          time='10:01'
          status={Chat.Viewport.Message.ENUMS.Status.Send}
        >
          Отправлено
        </Chat.Viewport.Message>
        <Chat.Viewport.Message
          side='end'
          time='10:02'
          status={Chat.Viewport.Message.ENUMS.Status.Read}
        >
          Прочитано
        </Chat.Viewport.Message>
      </Chat.Viewport>
    </Chat>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
