'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Chat } from '@mosuk/ui/components/Chat';

export default function PageChatSeparator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='separator' className='scroll-mt-14'>
        Separator
      </Typography>

      <Demo>
        <PageChatSeparatorPreview />
        <PageChatSeparatorCode />
      </Demo>
    </Section>
  );
}

function PageChatSeparatorPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-64', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-52')}>
        <Chat.Viewport>
          <Chat.Viewport.Separator>Вчера</Chat.Viewport.Separator>
          <Chat.Viewport.Message side='start' time='18:40'>
            Старое сообщение
          </Chat.Viewport.Message>
          <Chat.Viewport.Separator>Сегодня</Chat.Viewport.Separator>
          <Chat.Viewport.Message side='end' time='10:02'>
            Новое сообщение
          </Chat.Viewport.Message>
        </Chat.Viewport>
      </Chat>
    </Demo.Preview>
  );
}

function PageChatSeparatorCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Chat>
      <Chat.Viewport>
        <Chat.Viewport.Separator>Вчера</Chat.Viewport.Separator>
        <Chat.Viewport.Message side='start' time='18:40'>
          Старое сообщение
        </Chat.Viewport.Message>
        <Chat.Viewport.Separator>Сегодня</Chat.Viewport.Separator>
        <Chat.Viewport.Message side='end' time='10:02'>
          Новое сообщение
        </Chat.Viewport.Message>
      </Chat.Viewport>
    </Chat>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
