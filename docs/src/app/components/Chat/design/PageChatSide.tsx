'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Chat } from '@mosuk/ui/components/Chat';

export default function PageChatSide() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='side' className='scroll-mt-14'>
        Side
      </Typography>

      <Demo>
        <PageChatSidePreview />
        <PageChatSideCode />
      </Demo>
    </Section>
  );
}

function PageChatSidePreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-64', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-52')}>
        <Chat.Viewport>
          <Chat.Viewport.Message side='start' time='10:01'>
            Сообщение слева (start)
          </Chat.Viewport.Message>
          <Chat.Viewport.Message side='end' time='10:02'>
            Сообщение справа (end)
          </Chat.Viewport.Message>
        </Chat.Viewport>
      </Chat>
    </Demo.Preview>
  );
}

function PageChatSideCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Chat>
      <Chat.Viewport>
        <Chat.Viewport.Message side='start' time='10:01'>
          Сообщение слева (start)
        </Chat.Viewport.Message>
        <Chat.Viewport.Message side='end' time='10:02'>
          Сообщение справа (end)
        </Chat.Viewport.Message>
      </Chat.Viewport>
    </Chat>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
